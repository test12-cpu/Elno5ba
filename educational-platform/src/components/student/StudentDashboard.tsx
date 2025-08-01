import React, { useState, useEffect } from 'react';
import type { useParams, Link } from 'react-router-dom';
import type { useAuth } from '../../context/AuthContext';
import type { useSubject } from '../../context/SubjectContext';
import type { DashboardStats } from '../../types';
import Header from '../shared/Header';
import LoadingSpinner from '../shared/LoadingSpinner';

const StudentDashboard: React.FC = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const { user } = useAuth();
  const { selectedSubject, getSubjectById } = useSubject();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (subjectId && !selectedSubject) {
      const subject = getSubjectById(subjectId);
      // Handle subject not found
    }
  }, [subjectId, selectedSubject, getSubjectById]);

  useEffect(() => {
    // Mock data loading
    const loadStats = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockStats: DashboardStats = {
        totalStudents: 28, // Not relevant for student
        totalLectures: 15,
        totalExams: 4,
        attendanceRate: 92,
        recentActivity: [
          {
            id: '1',
            type: 'lecture',
            title: 'درس الجبر الأساسي',
            timestamp: new Date().toISOString(),
            details: 'درس جديد متاح'
          },
          {
            id: '2',
            type: 'exam',
            title: 'اختبار الوحدة الثانية',
            timestamp: new Date(Date.now() - 3600000).toISOString(),
            details: 'النتيجة: 85/100'
          },
          {
            id: '3',
            type: 'file',
            title: 'مذكرة الدرس الخامس',
            timestamp: new Date(Date.now() - 7200000).toISOString(),
            details: 'ملف جديد متاح للتحميل'
          },
        ]
      };
      
      setStats(mockStats);
      setIsLoading(false);
    };

    loadStats();
  }, []);

  if (!selectedSubject) {
    return <LoadingSpinner message="جاري تحميل بيانات المادة..." />;
  }

  const quickActions = [
    {
      title: 'رمز QR للحضور',
      description: 'اعرض رمزك للمعلم',
      icon: '📱',
      link: `/student/subject/${subjectId}/qr`,
      color: 'bg-green-500'
    },
    {
      title: 'المحاضرات',
      description: 'تصفح المحاضرات المتاحة',
      icon: '📚',
      link: `/student/subject/${subjectId}/lectures`,
      color: 'bg-blue-500'
    },
    {
      title: 'سجل الحضور',
      description: 'تابع حضورك وغيابك',
      icon: '✅',
      link: `/student/subject/${subjectId}/attendance`,
      color: 'bg-yellow-500'
    },
    {
      title: 'الاختبارات',
      description: 'شاهد نتائج اختباراتك',
      icon: '📝',
      link: `/student/subject/${subjectId}/exams`,
      color: 'bg-orange-500'
    },
    {
      title: 'المواد والملفات',
      description: 'حمّل المذكرات والملفات',
      icon: '📎',
      link: `/student/subject/${subjectId}/files`,
      color: 'bg-purple-500'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {selectedSubject.nameArabic}
          </h1>
          <p className="text-gray-600">
            مرحباً {user?.name} - {user?.grade === 'first' ? 'الصف الأول' : user?.grade === 'second' ? 'الصف الثاني' : 'الصف الثالث'}
          </p>
        </div>

        {/* Stats Cards */}
        {isLoading ? (
          <LoadingSpinner message="جاري تحميل الإحصائيات..." />
        ) : stats ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {stats.totalLectures}
              </div>
              <div className="text-gray-600">عدد المحاضرات</div>
            </div>

            <div className="card text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {stats.attendanceRate}%
              </div>
              <div className="text-gray-600">معدل الحضور</div>
            </div>

            <div className="card text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">
                {stats.totalExams}
              </div>
              <div className="text-gray-600">عدد الاختبارات</div>
            </div>

            <div className="card text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                B+
              </div>
              <div className="text-gray-600">التقدير العام</div>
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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

          {/* Next Lecture */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">المحاضرة القادمة</h2>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white text-xl ml-4">
                  📚
                </div>
                <div>
                  <h3 className="font-bold text-blue-900">الهندسة الإقليدية</h3>
                  <p className="text-sm text-blue-700">الدرس السابع</p>
                </div>
              </div>
              
              <div className="space-y-2 text-sm text-blue-800">
                <p><strong>التاريخ:</strong> غداً - {new Date(Date.now() + 86400000).toLocaleDateString('ar-SA')}</p>
                <p><strong>الوقت:</strong> 08:30 صباحاً</p>
                <p><strong>المدة:</strong> 45 دقيقة</p>
              </div>
              
              <div className="mt-4">
                <Link 
                  to={`/student/subject/${subjectId}/qr`}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  تحضير رمز QR
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="mt-8">
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">تقدمك في المادة</h2>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">المحاضرات المكتملة</span>
                  <span className="text-sm text-gray-500">12 من 15</span>
                </div>
                <div className="bg-gray-200 rounded-full h-3">
                  <div className="bg-green-500 h-3 rounded-full" style={{ width: '80%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">الاختبارات المكتملة</span>
                  <span className="text-sm text-gray-500">3 من 4</span>
                </div>
                <div className="bg-gray-200 rounded-full h-3">
                  <div className="bg-blue-500 h-3 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">معدل الحضور</span>
                  <span className="text-sm text-gray-500">92%</span>
                </div>
                <div className="bg-gray-200 rounded-full h-3">
                  <div className="bg-yellow-500 h-3 rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;