import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Subject, Grade } from '../types';
import type { STORAGE_KEYS, SUBJECTS } from '../utils/constants';

interface SubjectContextType {
  selectedSubject: Subject | null;
  selectedGrade: Grade | null;
  setSelectedSubject: (subject: Subject | null) => void;
  setSelectedGrade: (grade: Grade | null) => void;
  clearSelection: () => void;
  getSubjectById: (id: string) => Subject | undefined;
  getAvailableSubjects: (userRole: 'teacher' | 'student', userGrade?: string, userSubjects?: string[]) => Subject[];
}

const SubjectContext = createContext<SubjectContextType | undefined>(undefined);

interface SubjectProviderProps {
  children: ReactNode;
}

export const SubjectProvider: React.FC<SubjectProviderProps> = ({ children }) => {
  const [selectedSubject, setSelectedSubjectState] = useState<Subject | null>(null);
  const [selectedGrade, setSelectedGradeState] = useState<Grade | null>(null);

  useEffect(() => {
    // Load saved selections from localStorage
    const savedSubjectId = localStorage.getItem(STORAGE_KEYS.SELECTED_SUBJECT);
    const savedGrade = localStorage.getItem(STORAGE_KEYS.SELECTED_GRADE);

    if (savedSubjectId) {
      const subject = SUBJECTS.find(s => s.id === savedSubjectId);
      if (subject) {
        setSelectedSubjectState(subject);
      }
    }

    if (savedGrade) {
      setSelectedGradeState(savedGrade as Grade);
    }
  }, []);

  const setSelectedSubject = (subject: Subject | null) => {
    setSelectedSubjectState(subject);
    if (subject) {
      localStorage.setItem(STORAGE_KEYS.SELECTED_SUBJECT, subject.id);
    } else {
      localStorage.removeItem(STORAGE_KEYS.SELECTED_SUBJECT);
    }
  };

  const setSelectedGrade = (grade: Grade | null) => {
    setSelectedGradeState(grade);
    if (grade) {
      localStorage.setItem(STORAGE_KEYS.SELECTED_GRADE, grade);
    } else {
      localStorage.removeItem(STORAGE_KEYS.SELECTED_GRADE);
    }
  };

  const clearSelection = () => {
    setSelectedSubject(null);
    setSelectedGrade(null);
  };

  const getSubjectById = (id: string): Subject | undefined => {
    return SUBJECTS.find(subject => subject.id === id);
  };

  const getAvailableSubjects = (
    userRole: 'teacher' | 'student',
    userGrade?: string,
    userSubjects?: string[]
  ): Subject[] => {
    if (userRole === 'teacher') {
      // Teacher can see subjects they are assigned to
      if (userSubjects && userSubjects.length > 0) {
        return SUBJECTS.filter(subject => userSubjects.includes(subject.id));
      }
      return SUBJECTS; // If no specific subjects, show all
    } else {
      // Student can see subjects available for their grade
      if (userGrade) {
        return SUBJECTS.filter(subject => subject.grades.includes(userGrade));
      }
      return SUBJECTS;
    }
  };

  const value: SubjectContextType = {
    selectedSubject,
    selectedGrade,
    setSelectedSubject,
    setSelectedGrade,
    clearSelection,
    getSubjectById,
    getAvailableSubjects,
  };

  return (
    <SubjectContext.Provider value={value}>
      {children}
    </SubjectContext.Provider>
  );
};

export const useSubject = () => {
  const context = useContext(SubjectContext);
  if (context === undefined) {
    throw new Error('useSubject must be used within a SubjectProvider');
  }
  return context;
};