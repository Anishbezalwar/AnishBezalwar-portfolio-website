import { NextRequest, NextResponse } from "next/server";
import { DecodedJwt } from "../../../../types/auth";

function base64UrlDecode(str: string): string {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) {
    base64 += "=";
  }
  return Buffer.from(base64, "base64").toString("utf8");
}

export async function GET(req: NextRequest) {
  try {
    const tokenCookie = req.cookies.get("auth_session_token");
    const authHeader = req.headers.get("authorization");

    const token = tokenCookie?.value || (authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : null);

    if (!token) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 200 });
    }

    const parts = token.split(".");
    if (parts.length !== 3) {
      return NextResponse.json({ authenticated: false, error: "Malformed token" }, { status: 401 });
    }

    const payloadJson = base64UrlDecode(parts[1]);
    const payload = JSON.parse(payloadJson);
    const headerJson = base64UrlDecode(parts[0]);
    const header = JSON.parse(headerJson);

    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) {
      const response = NextResponse.json({ authenticated: false, error: "Session token expired" }, { status: 401 });
      response.cookies.delete("auth_session_token");
      return response;
    }

    const decodedToken: DecodedJwt = {
      header,
      payload,
      signature: parts[2],
    };

    const user = {
      id: payload.sub,
      name: payload.name,
      email: payload.email,
      role: payload.role,
      avatar: payload.role === "ADMIN" ? "/profile.jpg" : "",
      title: payload.role === "ADMIN" ? "Full-Stack Engineer & Portfolio Owner" : "Technical Talent Lead",
      company: payload.company || undefined,
      permissions: payload.permissions || [],
    };

    return NextResponse.json({
      authenticated: true,
      user,
      token,
      decodedToken,
      expiresAt: new Date(payload.exp * 1000).toISOString(),
    });
  } catch (error) {
    console.error("Session verification error:", error);
    return NextResponse.json({ authenticated: false, error: "Failed to verify session" }, { status: 500 });
  }
}
