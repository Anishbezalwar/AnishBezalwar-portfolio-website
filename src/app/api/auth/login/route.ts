import { NextRequest, NextResponse } from "next/server";
import { AuthUser, DecodedJwt, UserRole } from "../../../../types/auth";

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
    const { action, username, password, recruiterName, recruiterCompany } = body;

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
        ],
      };
    } else if (action === "recruiter_login") {
      role = "RECRUITER";
      user = {
        id: `usr_rec_${Date.now()}`,
        name: recruiterName?.trim() || "Verified Tech Recruiter",
        email: "recruiter@guest.dev",
        role: "RECRUITER",
        avatar: "",
        title: "Technical Talent Lead",
        company: recruiterCompany?.trim() || "Technology Partner",
        permissions: [
          "recruiter:priority_contact",
          "recruiter:verified_credentials",
          "recruiter:interview_fastpass",
        ],
      };
    } else if (action === "github_login") {
      role = "RECRUITER";
      user = {
        id: `usr_gh_${Date.now()}`,
        name: "GitHub Developer / Reviewer",
        email: "dev@github.com",
        role: "RECRUITER",
        avatar: "",
        title: "Open-Source Peer Reviewer",
        company: "GitHub Ecosystem",
        permissions: ["recruiter:verified_credentials", "reviewer:access_repos"],
      };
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
