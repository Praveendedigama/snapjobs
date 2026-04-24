// SnapJob Shared Types
// Generated from Prisma schema + hand-written types

// ============================================================
// Enums (matching Prisma schema from PRD §9.2)
// ============================================================

export enum UserRole {
  SEEKER = "SEEKER",
  RECRUITER = "RECRUITER",
  ADMIN = "ADMIN",
}

export enum AccountStatus {
  ACTIVE = "ACTIVE",
  SUSPENDED = "SUSPENDED",
  BANNED = "BANNED",
  DEACTIVATED = "DEACTIVATED",
}

export enum SeekerVisibility {
  ACTIVE = "ACTIVE",
  PASSIVE = "PASSIVE",
  HIDDEN = "HIDDEN",
}

export enum RecruiterRole {
  OWNER = "OWNER",
  ADMIN = "ADMIN",
  RECRUITER = "RECRUITER",
  VIEWER = "VIEWER",
}

export enum CompanySize {
  STARTUP = "STARTUP",
  SMALL = "SMALL",
  MEDIUM = "MEDIUM",
  LARGE = "LARGE",
  ENTERPRISE = "ENTERPRISE",
}

export enum JobStatus {
  DRAFT = "DRAFT",
  PENDING_VERIFICATION = "PENDING_VERIFICATION",
  ACTIVE = "ACTIVE",
  CHANGES_REQUESTED = "CHANGES_REQUESTED",
  REJECTED = "REJECTED",
  CLOSED = "CLOSED",
  EXPIRED = "EXPIRED",
}

export enum JobType {
  FULL_TIME = "FULL_TIME",
  PART_TIME = "PART_TIME",
  CONTRACT = "CONTRACT",
  FREELANCE = "FREELANCE",
  INTERNSHIP = "INTERNSHIP",
}

export enum WorkMode {
  ON_SITE = "ON_SITE",
  REMOTE = "REMOTE",
  HYBRID = "HYBRID",
}

export enum ApplicationStatus {
  APPLIED = "APPLIED",
  UNDER_REVIEW = "UNDER_REVIEW",
  SHORTLISTED = "SHORTLISTED",
  REVEAL_REQUESTED = "REVEAL_REQUESTED",
  REVEALED = "REVEALED",
  INTERVIEW = "INTERVIEW",
  OFFERED = "OFFERED",
  HIRED = "HIRED",
  REJECTED = "REJECTED",
  WITHDRAWN = "WITHDRAWN",
}

export enum RevealStatus {
  PENDING_CONSENT = "PENDING_CONSENT",
  APPROVED = "APPROVED",
  DECLINED = "DECLINED",
  EXPIRED = "EXPIRED",
  REVOKED = "REVOKED",
}

export enum RevealType {
  STANDARD = "STANDARD",
  FULL = "FULL",
}

export enum ActorType {
  SEEKER = "SEEKER",
  RECRUITER = "RECRUITER",
  ADMIN = "ADMIN",
  SYSTEM = "SYSTEM",
}

export enum CreditTxnType {
  PURCHASE = "PURCHASE",
  REVEAL_HOLD = "REVEAL_HOLD",
  REVEAL_COMMIT = "REVEAL_COMMIT",
  REVEAL_REFUND = "REVEAL_REFUND",
  JOB_POST = "JOB_POST",
  ADMIN_ADJUSTMENT = "ADMIN_ADJUSTMENT",
  TRIAL_GRANT = "TRIAL_GRANT",
}

export enum MatchTier {
  STRONG_MATCH = "STRONG_MATCH",
  PARTIAL_MATCH = "PARTIAL_MATCH",
  STRETCH = "STRETCH",
  NOT_RECOMMENDED = "NOT_RECOMMENDED",
}

// ============================================================
// API Response Types
// ============================================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
}

export interface PageInput {
  page?: number;
  limit?: number;
}

export interface PageInfo {
  total: number;
  page: number;
  limit: number;
  hasNext: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  pageInfo: PageInfo;
}

// ============================================================
// Session Types (AuthEngine)
// ============================================================

export interface ClientMetadata {
  deviceType: string;
  os: string;
  browser: string;
  ipHint?: string;
  userAgent: string;
}

export interface SessionCreateResponse {
  sessionId: string;
  user: {
    id: string;
    email: string;
    role: UserRole;
    displayName?: string;
  };
  role: UserRole;
  requiresOnboarding: boolean;
  isExistingSnapUser: boolean;
}

// ============================================================
// AI Types
// ============================================================

export interface JobVerificationResult {
  verdict: "APPROVED" | "CHANGES_REQUESTED" | "REJECTED";
  quality_score: number;
  policy_issues: Array<{
    type: string;
    span: string;
    suggestion: string;
  }>;
  quality_issues: Array<{
    type: string;
    suggestion: string;
  }>;
  salary_reasonableness: "LOW" | "REASONABLE" | "HIGH" | "UNSPECIFIED";
  summary: string;
}

export interface CandidateMatchResult {
  match_score: number;
  tier: MatchTier;
  dimensions: {
    technical_skills: { score: number; details: string };
    experience: { score: number; details: string };
    education: { score: number; details: string };
    soft_skills: { score: number; details: string };
    location: { score: number; details: string };
    salary: { score: number; details: string };
  };
  strengths: string[];
  gaps: string[];
  evaluation: string;
}

// ============================================================
// Credit Types
// ============================================================

export const CREDIT_COSTS = {
  STANDARD_REVEAL: 5,
  FULL_REVEAL: 8,
  JOB_POST_AFTER_FREE: 1,
  FREE_JOB_POSTS_PER_MONTH: 10,
  STARTING_BALANCE: 20,
} as const;

export const FREE_TIER = {
  MAX_APPLICATIONS_PER_MONTH: 3,
} as const;
