import type { GradeInfo, Subject } from '../types';

export const GRADES: GradeInfo[] = [
  { id: 'first', name: 'First Grade', nameArabic: 'الصف الأول' },
  { id: 'second', name: 'Second Grade', nameArabic: 'الصف الثاني' },
  { id: 'third', name: 'Third Grade', nameArabic: 'الصف الثالث' },
];

export const SUBJECTS: Subject[] = [
  {
    id: 'math',
    name: 'Mathematics',
    nameArabic: 'الرياضيات',
    description: 'دروس الرياضيات للصفوف الدراسية',
    grades: ['first', 'second', 'third'],
    teacherId: 'teacher1',
  },
  {
    id: 'arabic',
    name: 'Arabic Language',
    nameArabic: 'اللغة العربية',
    description: 'دروس اللغة العربية والقواعد',
    grades: ['first', 'second', 'third'],
    teacherId: 'teacher2',
  },
  {
    id: 'science',
    name: 'Science',
    nameArabic: 'العلوم',
    description: 'دروس العلوم الطبيعية',
    grades: ['second', 'third'],
    teacherId: 'teacher3',
  },
  {
    id: 'english',
    name: 'English Language',
    nameArabic: 'اللغة الإنجليزية',
    description: 'دروس اللغة الإنجليزية',
    grades: ['first', 'second', 'third'],
    teacherId: 'teacher4',
  },
  {
    id: 'social',
    name: 'Social Studies',
    nameArabic: 'الدراسات الاجتماعية',
    description: 'دروس التاريخ والجغرافيا',
    grades: ['second', 'third'],
    teacherId: 'teacher5',
  },
];

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  
  // Teacher routes
  TEACHER_SELECT_SUBJECT: '/teacher/select-subject',
  TEACHER_DASHBOARD: '/teacher/subject/:subjectId/dashboard',
  TEACHER_LECTURES: '/teacher/subject/:subjectId/lectures',
  TEACHER_ATTENDANCE: '/teacher/subject/:subjectId/attendance',
  TEACHER_EXAMS: '/teacher/subject/:subjectId/exams',
  TEACHER_FILES: '/teacher/subject/:subjectId/files',
  TEACHER_STUDENTS: '/teacher/subject/:subjectId/students',
  
  // Student routes
  STUDENT_SELECT_SUBJECT: '/student/select-subject',
  STUDENT_DASHBOARD: '/student/subject/:subjectId/dashboard',
  STUDENT_LECTURES: '/student/subject/:subjectId/lectures',
  STUDENT_ATTENDANCE: '/student/subject/:subjectId/attendance',
  STUDENT_EXAMS: '/student/subject/:subjectId/exams',
  STUDENT_FILES: '/student/subject/:subjectId/files',
  STUDENT_QR: '/student/subject/:subjectId/qr',
};

export const STORAGE_KEYS = {
  USER: 'educational_platform_user',
  SELECTED_SUBJECT: 'educational_platform_selected_subject',
  SELECTED_GRADE: 'educational_platform_selected_grade',
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    REFRESH: '/api/auth/refresh',
  },
  SUBJECTS: '/api/subjects',
  LECTURES: '/api/lectures',
  ATTENDANCE: '/api/attendance',
  EXAMS: '/api/exams',
  FILES: '/api/files',
  STUDENTS: '/api/students',
};

export const MOCK_USERS = [
  {
    id: 'teacher1',
    name: 'أحمد محمد',
    email: 'ahmed@school.com',
    role: 'teacher' as const,
    subjects: ['math', 'science'],
  },
  {
    id: 'teacher2',
    name: 'فاطمة علي',
    email: 'fatima@school.com',
    role: 'teacher' as const,
    subjects: ['arabic'],
  },
  {
    id: 'student1',
    name: 'محمد أحمد',
    email: 'mohamed@student.com',
    role: 'student' as const,
    grade: 'second',
  },
  {
    id: 'student2',
    name: 'سارة محمود',
    email: 'sara@student.com',
    role: 'student' as const,
    grade: 'first',
  },
];