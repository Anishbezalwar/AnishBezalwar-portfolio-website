import { NextRequest, NextResponse } from "next/server";
import { AuthUser, DecodedJwt, UserRole } from "../../../../types/auth";
import { addOrUpdateVisitor } from "../../../../utils/visitorStore";

// Helper to base64url encode
function base64UrlEncode(obj: object | string): string {
  const str = typeof obj === "string" ? obj : JSON.stringify(obj);
  return Buffer.from(str)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      action,
      username,
      password,
      recruiterName,
      recruiterEmail,
      recruiterCompany,
      recruiterPurpose,
      recruiterNote,
      recruiterLinkedin,
      githubUsername,
      developerName,
      developerEmail,
      developerCompany,
      avatarUrl,
      updatedUser,
    } = body;

    let role: UserRole = "GUEST";
    let user: AuthUser;

    if (action === "admin_login") {
      const validAdmin =
        (username === "admin" || username === "anish@bezalwar.dev" || username === "anish") &&
        (password === "dev2026" || password === "admin2026" || password === "admin");

      if (!validAdmin) {
        return NextResponse.json(
          { error: "Invalid developer credentials. Try demo credentials: admin / dev2026" },
          { status: 401 }
        );
      }

      role = "ADMIN";
      user = {
        id: "usr_admin_001",
        name: "Anish Bezalwar",
        email: "anish@bezalwar.dev",
        role: "ADMIN",
        avatar: "/profile.jpg",
        title: "Full-Stack Engineer & Portfolio Owner",
        permissions: [
          "admin:manage_status",
          "admin:update_telemetry",
          "admin:export_credentials",
          "admin:view_audit_logs",
          "admin:manage_visitors",
        ],
      };
    } else if (action === "recruiter_login") {
      role = "RECRUITER";
      const cleanName = recruiterName?.trim() || "Verified Tech Recruiter";
      const cleanEmail = recruiterEmail?.trim() || "recruiter@guest.dev";
      const cleanCompany = recruiterCompany?.trim() || "Tech Talent Partner";
      const cleanPurpose = recruiterPurpose?.trim() || "Full-Time & Sprints Hiring";
      const cleanNote = recruiterNote?.trim() || "Checked in to review technical accomplishments and discuss engineering opportunities.";

      user = {
        id: `usr_rec_${Date.now()}`,
        name: cleanName,
        email: cleanEmail,
        role: "RECRUITER",
        avatar: "",
        title: "Technical Talent Lead",
        company: cleanCompany,
        linkedin: recruiterLinkedin?.trim() || undefined,
        purpose: cleanPurpose,
        note: cleanNote,
        enteredAt: new Date().toISOString(),
        permissions: [
          "recruiter:priority_contact",
          "recruiter:verified_credentials",
          "recruiter:interview_fastpass",
          "recruiter:download_profile",
        ],
      };

      // Automatically capture into visitor store so portfolio owner gets full intelligence
      addOrUpdateVisitor({
        name: cleanName,
        email: cleanEmail,
        role: "RECRUITER",
        title: "Technical Talent Lead",
        company: cleanCompany,
        linkedin: recruiterLinkedin?.trim() || undefined,
        purpose: cleanPurpose,
        note: cleanNote,
        source: "Recruiter VIP Check-In",
      });
    } else if (action === "developer_login" || action === "github_login") {
      role = "DEVELOPER";
      const cleanGhUser = githubUsername?.trim() || "github-developer";
      const cleanName = developerName?.trim() || (githubUsername?.trim() ? `${githubUsername.trim()} (GitHub Peer)` : "GitHub Developer / Reviewer");
      const cleanEmail = developerEmail?.trim() || `${cleanGhUser.toLowerCase()}@github.peer`;
      const cleanCompany = developerCompany?.trim() || "Open-Source Community";
      const cleanAvatar = avatarUrl || (cleanGhUser ? `https://github.com/${cleanGhUser}.png` : "");
      const cleanPurpose = "Peer Code Review & Technical Architecture Assessment";
      const cleanNote = recruiterNote?.trim() || "Verified open-source peer developer evaluating portfolio projects and source code.";

      user = {
        id: `usr_dev_${Date.now()}`,
        name: cleanName,
        email: cleanEmail,
        role: "DEVELOPER",
        avatar: cleanAvatar,
        title: "Software Engineer / Code Reviewer",
        company: cleanCompany,
        githubUsername: cleanGhUser,
        purpose: cleanPurpose,
        note: cleanNote,
        enteredAt: new Date().toISOString(),
        permissions: [
          "recruiter:verified_credentials",
          "reviewer:access_repos",
          "reviewer:inspect_architecture",
        ],
      };

      // Automatically capture into visitor store
      addOrUpdateVisitor({
        name: cleanName,
        email: cleanEmail,
        role: "DEVELOPER",
        title: "Software Engineer / Peer Reviewer",
        company: cleanCompany,
        githubUsername: cleanGhUser,
        avatar: cleanAvatar,
        purpose: cleanPurpose,
        note: cleanNote,
        source: "GitHub Developer Connect",
      });
    } else if (action === "update_profile" && updatedUser) {
      user = {
        ...updatedUser,
      };
      role = user.role || "GUEST";

      // Sync updated profile to visitor store
      if (user.role !== "ADMIN") {
        addOrUpdateVisitor({
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          title: user.title,
          company: user.company,
          githubUsername: user.githubUsername,
          linkedin: user.linkedin,
          avatar: user.avatar,
          purpose: user.purpose || "Portfolio Review",
          note: user.note,
          source: "Profile Update",
        });
      }
    } else {
      return NextResponse.json({ error: "Unsupported authentication action" }, { status: 400 });
    }

    // Generate JWT structure
    const now = Math.floor(Date.now() / 1000);
    const exp = now + 60 * 60 * 24; // 24 hours

    const header = {
      alg: "HS256",
      typ: "JWT",
    };

    const payload = {
      sub: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      permissions: user.permissions,
      company: user.company || undefined,
      githubUsername: user.githubUsername || undefined,
      purpose: user.purpose || undefined,
      iat: now,
      exp: exp,
      iss: "https://anishbezalwar.dev/auth",
      aud: "portfolio-client",
      jti: `jwt_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
    };

    const headerEnc = base64UrlEncode(header);
    const payloadEnc = base64UrlEncode(payload);
    // Simulated HMAC-SHA256 signature representation
    const signature = base64UrlEncode(`sig_${headerEnc}.${payloadEnc}_sec_2026`);

    const token = `${headerEnc}.${payloadEnc}.${signature}`;

    const decodedToken: DecodedJwt = {
      header,
      payload,
      signature,
    };

    const response = NextResponse.json({
      success: true,
      user,
      token,
      decodedToken,
      issuedAt: new Date(now * 1000).toISOString(),
      expiresAt: new Date(exp * 1000).toISOString(),
    });

    // Set secure cookie
    response.cookies.set("auth_session_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Auth error:", error);
    return NextResponse.json({ error: "Internal server authentication failure" }, { status: 500 });
  }
}

