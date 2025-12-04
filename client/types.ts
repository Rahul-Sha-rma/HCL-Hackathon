// -----------------------------
// USER ROLES
// -----------------------------
export enum UserRole {
  PATIENT = "patient",
  DOCTOR = "doctor",
}

// -----------------------------
// USER MODEL (MongoDB-backed)
// -----------------------------
export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;

  // ===== Patient fields =====
  age?: number;
  allergies?: string[];
  medications?: string[];

  // A patient has ONE doctor
  doctorId?: string | null;

  // ===== Doctor fields =====
  specialization?: string;

  // A doctor has MANY assigned patients
  patientIds?: string[];

  // Only stored in DB, not needed in frontend
  passwordHash?: string;

  createdAt?: string;
  updatedAt?: string;
}

// -----------------------------
// WELLNESS GOALS / LOGS
// -----------------------------
export interface WellnessGoal {
  _id: string;
  patientId: string;

  // ISO Date string
  createdAt: string;
  updatedAt?: string;

  // Activity logs
  steps: number;
  activeMinutes: number;

  // Extra health metrics
  sleepHours?: number;
  waterIntake?: number; // ml
  mood?: string;
}

// -----------------------------
// REMINDERS
// -----------------------------
export interface Reminder {
  _id: string;
  patientId: string;

  text: string;
  dueDate: string;

  status: "upcoming" | "completed" | "missed";
  type: "medication" | "appointment" | "lifestyle";

  createdAt?: string;
  updatedAt?: string;
}

// -----------------------------
// AUTH STATE
// -----------------------------
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
