import React from 'react';
import type { Grade } from '../../types';
import type { GRADES } from '../../utils/constants';
import type { useSubject } from '../../context/SubjectContext';

interface ClassSelectorProps {
  availableGrades: string[];
  onGradeSelect: (grade: Grade) => void;
}

const ClassSelector: React.FC<ClassSelectorProps> = ({ 
  availableGrades, 
  onGradeSelect 
}) => {
  const { selectedGrade } = useSubject();

  const filteredGrades = GRADES.filter(grade => 
    availableGrades.includes(grade.id)
  );

  return (
    <div className="mb-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        اختر الصف الدراسي:
      </h3>
      
      <div className="flex flex-wrap gap-3">
        {filteredGrades.map((grade) => (
          <button
            key={grade.id}
            onClick={() => onGradeSelect(grade.id)}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              selectedGrade === grade.id
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {grade.nameArabic}
          </button>
        ))}
      </div>
      
      {!selectedGrade && (
        <p className="mt-3 text-sm text-gray-500">
          يرجى اختيار الصف الدراسي لعرض البيانات المناسبة
        </p>
      )}
    </div>
  );
};

export default ClassSelector;