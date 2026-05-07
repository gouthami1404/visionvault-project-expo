import { z } from 'zod'

// UserProfile schema
export const UserProfileSchema = z.object({
  uid: z.string(),
  role: z.enum(['student', 'parent']),
  displayName: z.string().optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  language: z.enum(['en', 'hi', 'kn']),
  educationLevel: z.enum(['10th', '12th', 'UG', 'PG']).optional(),
  interests: z.array(z.string()).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export type UserProfile = z.infer<typeof UserProfileSchema>

// InterestOption schema
export const InterestOptionSchema = z.object({
  id: z.string(),
  labelKey: z.string(),
  descriptionKey: z.string(),
})

export type InterestOption = z.infer<typeof InterestOptionSchema>

// Course schema
export const CourseSchema = z.object({
  id: z.string(),
  domainId: z.string(),
  name: z.string(),
  shortDescription: z.string(),
  syllabusUrl: z.string().url().optional(),
  videoUrl: z.string().url().optional(),
})

export type Course = z.infer<typeof CourseSchema>

// Exam schema
export const ExamSchema = z.object({
  id: z.string(),
  courseId: z.string().optional(),
  domainId: z.string().optional(),
  name: z.string(),
  eligibility: z.string(),
  syllabusUrl: z.string().url().optional(),
  applicationWindow: z.object({
    start: z.date(),
    end: z.date(),
  }).optional(),
})

export type Exam = z.infer<typeof ExamSchema>

// Recommendation schema
export const RecommendationSchema = z.object({
  id: z.string(),
  uid: z.string(),
  createdAt: z.date(),
  courses: z.array(z.string()),
  rationale: z.string(),
})

export type Recommendation = z.infer<typeof RecommendationSchema>

// TimelineItem schema
export const TimelineItemSchema = z.object({
  id: z.string(),
  scope: z.enum(['national', 'user']),
  title: z.string(),
  date: z.date(),
  category: z.enum(['exam', 'application', 'counselling']),
  link: z.string().url().optional(),
  description: z.string().optional(),
})

export type TimelineItem = z.infer<typeof TimelineItemSchema>

// SavedCollege schema
export const SavedCollegeSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.literal('govt'),
  distanceKm: z.number().optional(),
  website: z.string().url().optional(),
  location: z.object({
    lat: z.number(),
    lng: z.number(),
  }).optional(),
})

export type SavedCollege = z.infer<typeof SavedCollegeSchema>

// SavedMaterial schema
export const SavedMaterialSchema = z.object({
  id: z.string(),
  title: z.string(),
  kind: z.enum(['ebook', 'course', 'video']),
  url: z.string().url(),
  cached: z.boolean(),
})

export type SavedMaterial = z.infer<typeof SavedMaterialSchema>

// Scholarship schema
export const ScholarshipSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.string(),
  annualIncomeLimit: z.number().optional(),
  location: z.string().optional(),
  description: z.string(),
  link: z.string().url(),
  deadline: z.date().optional(),
})

export type Scholarship = z.infer<typeof ScholarshipSchema>

// College schema (extended)
export const CollegeSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.literal('govt'),
  fees: z.number(),
  courses: z.array(z.string()),
  jobRoles: z.array(z.string()),
  relevantExams: z.array(z.string()),
  trends: z.string().optional(),
  cutoffs: z.string().optional(),
  eligibility: z.string(),
  facilities: z.array(z.string()),
  website: z.string().url().optional(),
  location: z.object({
    lat: z.number(),
    lng: z.number(),
    address: z.string(),
  }),
})

export type College = z.infer<typeof CollegeSchema>

// Form schemas
export const LoginFormSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export const SignupFormSchema = z.object({
  displayName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

export const PhoneFormSchema = z.object({
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, "Invalid phone number"),
})

export const EducationLevelFormSchema = z.object({
  level: z.enum(['10th', '12th', 'UG', 'PG']),
})

export const InterestsFormSchema = z.object({
  interests: z.array(z.string()).min(1, "Select at least one interest"),
})

export const ScholarshipFilterSchema = z.object({
  category: z.string().optional(),
  annualIncome: z.number().optional(),
  location: z.string().optional(),
})
