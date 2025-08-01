import React, { useState, useEffect } from 'react';
import type { useParams, Link } from 'react-router-dom';
import type { useSubject } from '../../context/SubjectContext';
import type { Grade, DashboardStats } from '../../types';
import Header from '../shared/Header';
import ClassSelector from './ClassSelector';
import LoadingSpinner from '../shared/LoadingSpinner';

const TeacherDashboard: React.FC = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const { selectedSubject, selectedGrade, setSelectedGrade, getSubjectById } = useSubject();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (subjectId && !selectedSubject) {
      const subject = getSubjectById(subjectId);
      // If subject not found or not selected, handle appropriately
    }
  }, [subjectId, selectedSubject, getSubjectById]);

  useEffect(() => {
    // Mock data loading
    const loadStats = async () => {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockStats: DashboardStats = {
        totalStudents: selectedGrade ? 28 : 85,
        totalLectures: selectedGrade ? 12 : 36,
        totalExams: selectedGrade ? 3 : 9,
        attendanceRate: selectedGrade ? 85 : 82,
        recentActivity: [
          {
            id: '1',
            type: 'lecture',
            title: 'درس الجبر الأساسي',
            timestamp: new Date().toISOString(),
            details: 'تم إنشاء درس جديد'
          },
          {
            id: '2',
            type: 'attendance',
            title: 'تسجيل الحضور',
            timestamp: new Date(Date.now() - 3600000).toISOString(),
            details: '25 طالب حاضر'
          },
          {
            id: '3',
            type: 'exam',
            title: 'اختبار الوحدة الثانية',
            timestamp: new Date(Date.now() - 7200000).toISOString(),
            details: 'تم إنشاء اختبار جديد'
          },
        ]
      };
      
      setStats(mockStats);
      setIsLoading(false);
    };

    loadStats();
  }, [selectedGrade]);

  const handleGradeSelect = (grade: Grade) => {
    setSelectedGrade(grade);
  };

  if (!selectedSubject) {
    return <LoadingSpinner message="جاري تحميل بيانات المادة..." />;
  }

  const quickActions = [
    {
      title: 'إدارة المحاضرات',
      description: 'إضافة وتعديل المحاضرات',
      icon: '📚',
      link: `/teacher/subject/${subjectId}/lectures`,
      color: 'bg-blue-500'
    },
    {
      title: 'تسجيل الحضور',
      description: 'مسح QR Code للحضور',
      icon: '✅',
      link: `/teacher/subject/${subjectId}/attendance`,
      color: 'bg-green-500'
    },
    {
      title: 'إدارة الاختبارات',
      description: 'إنشاء وإدارة الاختبارات',
      icon: '📝',
      link: `/teacher/subject/${subjectId}/exams`,
      color: 'bg-orange-500'
    },
    {
      title: 'الملفات والمواد',
      description: 'رفع ومشاركة الملفات',
      icon: '📎',
      link: `/teacher/subject/${subjectId}/files`,
      color: 'bg-purple-500'
    },
    {
      title: 'قائمة الطلاب',
      description: 'عرض وإدارة الطلاب',
      icon: '👥',
      link: `/teacher/subject/${subjectId}/students`,
      color: 'bg-indigo-500'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Subject Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {selectedSubject.nameArabic}
          </h1>
          <p className="text-gray-600">
            {selectedSubject.description}
          </p>
        </div>

        {/* Class Selector */}
        <ClassSelector 
          availableGrades={selectedSubject.grades}
          onGradeSelect={handleGradeSelect}
        />

        {selectedGrade && (
          <>
            {/* Stats Cards */}
            {isLoading ? (
              <LoadingSpinner message="جاري تحميل الإحصائيات..." />
            ) : stats ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="card text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {stats.totalStudents}
                  </div>
                  <div className="text-gray-600">عدد الطلاب</div>
                </div>

                <div className="card text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {stats.totalLectures}
                  </div>
                  <div className="text-gray-600">عدد المحاضرات</div>
                </div>

                <div className="card text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-2">
                    {stats.totalExams}
                  </div>
                  <div className="text-gray-600">عدد الاختبارات</div>
                </div>

                <div className="card text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    {stats.attendanceRate}%
                  </div>
                  <div className="text-gray-600">معدل الحضور</div>
                </div>
              </div>
            ) : null}

            {/* Quick Actions */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">الإجراءات السريعة</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {quickActions.map((action, index) => (
                  <Link
                    key={index}
                    to={action.link}
                    className="card hover:shadow-xl transition-shadow transform hover:scale-105 duration-200"
                  >
                    <div className="flex items-center">
                      <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center text-white text-2xl ml-4`}>
                        {action.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">
                          {action.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {action.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            {stats && (
              <div className="card">
                <h2 className="text-xl font-bold text-gray-900 mb-4">النشاط الأخير</h2>
                <div className="space-y-4">
                  {stats.recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center ml-4">
                        <span className="text-blue-600">
                          {activity.type === 'lecture' && '📚'}
                          {activity.type === 'attendance' && '✅'}
                          {activity.type === 'exam' && '📝'}
                          {activity.type === 'file' && '📎'}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{activity.title}</h4>
                        <p className="text-sm text-gray-600">{activity.details}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(activity.timestamp).toLocaleString('ar-SA')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default TeacherDashboard;