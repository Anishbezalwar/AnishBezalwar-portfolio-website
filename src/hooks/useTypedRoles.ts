"use client";

import { useState, useEffect } from "react";
import { profileData } from "../data/profile";

let globalDisplayedText = profileData.roles[0];
let globalRoleIndex = 0;
let globalIsDeleting = false;
let soundEnabled = true;
const listeners = new Set<() => void>();

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTypingSound(isDeleting = false) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx || ctx.state !== "running") return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Subtle mechanical typing sound frequency profile
    const freq = isDeleting ? 280 + Math.random() * 40 : 580 + Math.random() * 90;
    const duration = isDeleting ? 0.012 : 0.016;

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + duration);

    // Soft volume envelope for a crisp, non-intrusive sound
    gain.gain.setValueAtTime(0.018, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Fallback if audio context is blocked
  }
}

function notify() {
  listeners.forEach((listener) => listener());
}

let timerStarted = false;

function startGlobalTimer() {
  if (timerStarted) return;
  timerStarted = true;

  const roles = profileData.roles;
  let text = roles[0];
  let roleIndex = 0;
  let isDeleting = false;

  function tick() {
    const currentRole = roles[roleIndex] || roles[0];

    if (isDeleting) {
      text = currentRole.substring(0, text.length - 1);
    } else {
      text = currentRole.substring(0, text.length + 1);
    }

    if (text.length > 0) {
      playTypingSound(isDeleting);
    }

    globalDisplayedText = text;
    globalRoleIndex = roleIndex;
    globalIsDeleting = isDeleting;
    notify();

    let nextDelay = isDeleting ? 40 : 75;

    if (!isDeleting && text === currentRole) {
      nextDelay = 2200; // Pause when word is completely typed
      isDeleting = true;
    } else if (isDeleting && text === "") {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      nextDelay = 350; // Brief pause before starting next word
    }

    setTimeout(tick, nextDelay);
  }

  setTimeout(tick, 800);
}

export function toggleTypingSound() {
  soundEnabled = !soundEnabled;
  notify();
  return soundEnabled;
}

export function isTypingSoundEnabled() {
  return soundEnabled;
}

export function useTypedRoles() {
  const [state, setState] = useState({
    displayedText: globalDisplayedText,
    roleIndex: globalRoleIndex,
    isDeleting: globalIsDeleting,
    currentRole: profileData.roles[globalRoleIndex] || profileData.roles[0],
    soundEnabled,
  });

  useEffect(() => {
    // Auto-unlock Web Audio API context on first user interaction
    const unlockAudio = () => {
      getAudioContext();
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
    window.addEventListener("click", unlockAudio);
    window.addEventListener("keydown", unlockAudio);

    startGlobalTimer();

    const handleUpdate = () => {
      setState({
        displayedText: globalDisplayedText,
        roleIndex: globalRoleIndex,
        isDeleting: globalIsDeleting,
        currentRole: profileData.roles[globalRoleIndex] || profileData.roles[0],
        soundEnabled,
      });
    };

    listeners.add(handleUpdate);
    return () => {
      listeners.delete(handleUpdate);
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
    };
  }, []);

  return state;
}

