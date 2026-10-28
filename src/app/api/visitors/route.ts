import { NextRequest, NextResponse } from "next/server";
import { getVisitors, addOrUpdateVisitor, deleteVisitor, getVisitorStats } from "../../../utils/visitorStore";

export async function GET() {
  try {
    const visitors = getVisitors();
    const stats = getVisitorStats();
    return NextResponse.json({ success: true, visitors, stats });
  } catch (error) {
    console.error("Error fetching visitors:", error);
    return NextResponse.json({ error: "Failed to load visitors" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, role, title, company, githubUsername, linkedin, avatar, purpose, note } = body;

    if (!name && !email) {
      return NextResponse.json({ error: "Name or email is required" }, { status: 400 });
    }

    const visitor = addOrUpdateVisitor({
      name: name?.trim() || "Anonymous Tech Visitor",
      email: email?.trim() || "visitor@guest.dev",
      role: role || "GUEST",
      title: title?.trim(),
      company: company?.trim(),
      githubUsername: githubUsername?.trim(),
      linkedin: linkedin?.trim(),
      avatar: avatar?.trim(),
      purpose: purpose?.trim() || "Reviewing Portfolio",
      note: note?.trim(),
    });

    const stats = getVisitorStats();
    return NextResponse.json({ success: true, visitor, stats });
  } catch (error) {
    console.error("Error saving visitor:", error);
    return NextResponse.json({ error: "Failed to save visitor information" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Visitor ID is required" }, { status: 400 });
    }

    const removed = deleteVisitor(id);
    const visitors = getVisitors();
    const stats = getVisitorStats();

    return NextResponse.json({ success: removed, visitors, stats });
  } catch (error) {
    console.error("Error deleting visitor:", error);
    return NextResponse.json({ error: "Failed to delete visitor" }, { status: 500 });
  }
}
