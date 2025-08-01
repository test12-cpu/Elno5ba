import React from 'react';
import type { useNavigate } from 'react-router-dom';
import type { useAuth } from '../../context/AuthContext';
import type { useSubject } from '../../context/SubjectContext';
import type { Subject } from '../../types';
import Header from '../shared/Header';

const SubjectSelector: React.FC = () => {
  const { user } = useAuth();
  const { setSelectedSubject, getAvailableSubjects } = useSubject();
  const navigate = useNavigate();

  const availableSubjects = getAvailableSubjects(
    'teacher',
    undefined,
    user?.subjects
  );

  const handleSubjectSelect = (subject: Subject) => {
    setSelectedSubject(subject);
    navigate(`/teacher/subject/${subject.id}/dashboard`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            مرحباً {user?.name}
          </h1>
          <p className="text-lg text-gray-600">
            اختر المادة التي تريد إدارتها
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableSubjects.map((subject) => (
            <div
              key={subject.id}
              className="card hover:shadow-xl transition-shadow cursor-pointer transform hover:scale-105 duration-200"
              onClick={() => handleSubjectSelect(subject)}
            >
              <div className="text-center">
                {/* Subject Icon */}
                <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">
                    {subject.id === 'math' && '🔢'}
                    {subject.id === 'arabic' && '📚'}
                    {subject.id === 'science' && '🔬'}
                    {subject.id === 'english' && '🌍'}
                    {subject.id === 'social' && '🏛️'}
                  </span>
                </div>
                
                {/* Subject Name */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {subject.nameArabic}
                </h3>
                
                {/* Subject Description */}
                <p className="text-gray-600 text-sm mb-4">
                  {subject.description}
                </p>
                
                {/* Available Grades */}
                <div className="flex flex-wrap justify-center gap-2">
                  {subject.grades.map((grade) => (
                    <span
                      key={grade}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {grade === 'first' && 'الأول'}
                      {grade === 'second' && 'الثاني'}
                      {grade === 'third' && 'الثالث'}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {availableSubjects.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📚</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              لا توجد مواد متاحة
            </h3>
            <p className="text-gray-600">
              لم يتم تعيين أي مواد لك بعد. يرجى التواصل مع إدارة المدرسة.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubjectSelector;