export type UserRole = "ADMIN" | "RECRUITER" | "DEVELOPER" | "GUEST";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  title: string;
  company?: string;
  githubUsername?: string;
  linkedin?: string;
  purpose?: string;
  note?: string;
  enteredAt?: string;
  permissions: string[];
}

export interface DecodedJwt {
  header: {
    alg: string;
    typ: string;
  };
  payload: {
    sub: string;
    name: string;
    email: string;
    role: UserRole;
    permissions: string[];
    company?: string;
    githubUsername?: string;
    purpose?: string;
    iat: number;
    exp: number;
    iss: string;
    aud: string;
    jti: string;
  };
  signature: string;
}

export interface AuthSession {
  user: AuthUser;
  token: string;
  decodedToken: DecodedJwt;
  issuedAt: string;
  expiresAt: string;
}

export interface DeveloperStatus {
  availability: "AVAILABLE_NOW" | "INTERVIEWING" | "SELECTIVE" | "SPRINT_MODE";
  statusMessage: string;
  activeSprint: string;
  updatedAt: string;
}

export interface SecurityAuditLog {
  id: string;
  timestamp: string;
  action: string;
  actor: string;
  role: UserRole;
  ip: string;
  status: "SUCCESS" | "WARNING" | "INFO";
}

export interface VisitorEntry {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  title?: string;
  company?: string;
  githubUsername?: string;
  linkedin?: string;
  avatar?: string;
  purpose: string;
  note?: string;
  enteredAt: string;
  lastActive: string;
  source?: string;
}

export interface VisitorStats {
  total: number;
  recruiters: number;
  developers: number;
  activeToday: number;
}
