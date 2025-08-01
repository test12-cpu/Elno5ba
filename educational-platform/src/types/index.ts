// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'teacher' | 'student';
  grade?: string; // للطالب
  subjects?: string[]; // للمعلم
}

// Subject Types
export interface Subject {
  id: string;
  name: string;
  nameArabic: string;
  description: string;
  grades: string[];
  teacherId: string;
}

// Grade Types
export type Grade = 'first' | 'second' | 'third';

export interface GradeInfo {
  id: Grade;
  name: string;
  nameArabic: string;
}

// Lecture Types
export interface Lecture {
  id: string;
  title: string;
  description: string;
  subjectId: string;
  grade: Grade;
  date: string;
  duration: number; // in minutes
  materials?: string[];
  isActive: boolean;
}

// Attendance Types
export interface AttendanceRecord {
  id: string;
  studentId: string;
  subjectId: string;
  lectureId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  timestamp?: string;
}

// Exam Types
export interface Exam {
  id: string;
  title: string;
  description: string;
  subjectId: string;
  grade: Grade;
  date: string;
  duration: number; // in minutes
  totalMarks: number;
  questions: Question[];
  isActive: boolean;
}

export interface Question {
  id: string;
  text: string;
  type: 'multiple-choice' | 'true-false' | 'essay';
  options?: string[];
  correctAnswer?: string;
  marks: number;
}

export interface ExamResult {
  id: string;
  examId: string;
  studentId: string;
  answers: Answer[];
  score: number;
  totalMarks: number;
  submittedAt: string;
}

export interface Answer {
  questionId: string;
  answer: string;
  isCorrect?: boolean;
}

// File Types
export interface File {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  subjectId: string;
  grade: Grade;
  uploadedBy: string;
  uploadedAt: string;
}

// Student specific
export interface StudentSubject {
  subjectId: string;
  grade: Grade;
  enrolledAt: string;
}

// QR Code Types
export interface QRCodeData {
  studentId: string;
  subjectId: string;
  timestamp: string;
}

// Dashboard Stats
export interface DashboardStats {
  totalStudents: number;
  totalLectures: number;
  totalExams: number;
  attendanceRate: number;
  recentActivity: ActivityItem[];
}

export interface ActivityItem {
  id: string;
  type: 'lecture' | 'exam' | 'attendance' | 'file';
  title: string;
  timestamp: string;
  details?: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: 'teacher' | 'student';
  grade?: Grade; // required for students
}