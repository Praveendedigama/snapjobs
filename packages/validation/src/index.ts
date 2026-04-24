import { z } from "zod";

// ============================================================
// Sri Lanka Districts (for location fields)
// ============================================================

export const SRI_LANKA_DISTRICTS = [
  "Colombo", "Gampaha", "Kalutara", "Kandy", "Matale", "Nuwara Eliya",
  "Galle", "Matara", "Hambantota", "Jaffna", "Kilinochchi", "Mannar",
  "Vavuniya", "Mullaitivu", "Batticaloa", "Ampara", "Trincomalee",
  "Kurunegala", "Puttalam", "Anuradhapura", "Polonnaruwa", "Badulla",
  "Monaragala", "Ratnapura", "Kegalle",
] as const;

export const districtSchema = z.enum(SRI_LANKA_DISTRICTS);

// ============================================================
// Auth Schemas
// ============================================================

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const sessionCreateSchema = z.object({
  clientMetadata: z.object({
    deviceType: z.string(),
    os: z.string(),
    browser: z.string(),
    ipHint: z.string().optional(),
    userAgent: z.string(),
  }),
});

// ============================================================
// Seeker Schemas
// ============================================================

export const seekerProfileSchema = z.object({
  displayName: z.string().min(2, "Name must be at least 2 characters").max(100),
  phone: z.string().optional(),
  locationDistrict: districtSchema,
  headline: z.string().max(200).optional(),
  bio: z.string().max(2000).optional(),
  salaryMin: z.number().int().min(0).optional(),
  salaryMax: z.number().int().min(0).optional(),
  yearsExperience: z.number().min(0).max(50).default(0),
});

export const workExperienceSchema = z.object({
  companyName: z.string().min(1).max(200),
  jobTitle: z.string().min(1).max(200),
  industry: z.string().optional(),
  startDate: z.string().or(z.date()),
  endDate: z.string().or(z.date()).optional(),
  isCurrent: z.boolean().default(false),
  description: z.string().max(2000).optional(),
});

export const educationSchema = z.object({
  institutionName: z.string().min(1).max(200),
  degree: z.string().min(1).max(200),
  fieldOfStudy: z.string().optional(),
  startDate: z.string().or(z.date()),
  endDate: z.string().or(z.date()).optional(),
  grade: z.string().optional(),
});

export const seekerSkillSchema = z.object({
  skillId: z.string(),
  yearsOfExperience: z.number().min(0).optional(),
  proficiency: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED", "EXPERT"]).optional(),
});

// ============================================================
// Recruiter / Company Schemas
// ============================================================

export const companySchema = z.object({
  name: z.string().min(2).max(200),
  industry: z.string().min(1),
  companySize: z.enum(["STARTUP", "SMALL", "MEDIUM", "LARGE", "ENTERPRISE"]),
  website: z.string().url().optional().or(z.literal("")),
  locationDistrict: districtSchema,
});

// ============================================================
// Job Schemas
// ============================================================

export const createJobSchema = z.object({
  title: z.string().min(5, "Job title must be at least 5 characters").max(200),
  description: z.string().min(50, "Description must be at least 50 characters").max(10000),
  categoryId: z.string().min(1),
  jobType: z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "FREELANCE", "INTERNSHIP"]),
  workMode: z.enum(["ON_SITE", "REMOTE", "HYBRID"]),
  locationDistrict: districtSchema,
  salaryMin: z.number().int().min(0).optional(),
  salaryMax: z.number().int().min(0).optional(),
  experienceMinYears: z.number().min(0).default(0),
  experienceMaxYears: z.number().min(0).optional(),
  requiredSkills: z.array(z.object({
    skillId: z.string(),
    weight: z.number().min(0).max(1).default(1),
  })).min(1, "At least one skill is required"),
  benefits: z.array(z.string()).optional(),
  expiresAt: z.string().or(z.date()),
});

export const updateJobSchema = createJobSchema.partial();

export const jobFilterSchema = z.object({
  categoryId: z.string().optional(),
  jobType: z.enum(["FULL_TIME", "PART_TIME", "CONTRACT", "FREELANCE", "INTERNSHIP"]).optional(),
  workMode: z.enum(["ON_SITE", "REMOTE", "HYBRID"]).optional(),
  locationDistrict: districtSchema.optional(),
  salaryMin: z.number().optional(),
  salaryMax: z.number().optional(),
  experienceMin: z.number().optional(),
  experienceMax: z.number().optional(),
  query: z.string().optional(),
});

// ============================================================
// Application Schemas
// ============================================================

export const applyToJobSchema = z.object({
  jobId: z.string().min(1),
  cvId: z.string().min(1),
  coverLetter: z.string().max(5000).optional(),
});

// ============================================================
// Reveal Schemas
// ============================================================

export const requestRevealSchema = z.object({
  jobId: z.string().min(1),
  anonId: z.string().min(1),
  type: z.enum(["STANDARD", "FULL"]),
});

export const respondToRevealSchema = z.object({
  response: z.enum(["APPROVE", "DECLINE"]),
});

// ============================================================
// Type Exports (inferred from schemas)
// ============================================================

export type SignInInput = z.infer<typeof signInSchema>;
export type SessionCreateInput = z.infer<typeof sessionCreateSchema>;
export type SeekerProfileInput = z.infer<typeof seekerProfileSchema>;
export type WorkExperienceInput = z.infer<typeof workExperienceSchema>;
export type EducationInput = z.infer<typeof educationSchema>;
export type SeekerSkillInput = z.infer<typeof seekerSkillSchema>;
export type CompanyInput = z.infer<typeof companySchema>;
export type CreateJobInput = z.infer<typeof createJobSchema>;
export type UpdateJobInput = z.infer<typeof updateJobSchema>;
export type JobFilterInput = z.infer<typeof jobFilterSchema>;
export type ApplyToJobInput = z.infer<typeof applyToJobSchema>;
export type RequestRevealInput = z.infer<typeof requestRevealSchema>;
export type RespondToRevealInput = z.infer<typeof respondToRevealSchema>;
