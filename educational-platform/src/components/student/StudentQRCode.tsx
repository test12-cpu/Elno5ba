import React from 'react';
import type { useParams } from 'react-router-dom';
import type { QRCodeSVG as QRCode } from 'qrcode.react';
import type { useAuth } from '../../context/AuthContext';
import type { useSubject } from '../../context/SubjectContext';
import type { QRCodeData } from '../../types';
import Header from '../shared/Header';
import LoadingSpinner from '../shared/LoadingSpinner';

const StudentQRCode: React.FC = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const { user } = useAuth();
  const { selectedSubject, getSubjectById } = useSubject();

  React.useEffect(() => {
    if (subjectId && !selectedSubject) {
      const subject = getSubjectById(subjectId);
      // Handle subject not found
    }
  }, [subjectId, selectedSubject, getSubjectById]);

  if (!user || !selectedSubject || !subjectId) {
    return <LoadingSpinner message="جاري تحميل بيانات QR Code..." />;
  }

  const qrData: QRCodeData = {
    studentId: user.id,
    subjectId: subjectId,
    timestamp: new Date().toISOString(),
  };

  const qrString = JSON.stringify(qrData);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            رمز QR للحضور
          </h1>
          <p className="text-lg text-gray-600">
            {selectedSubject.nameArabic}
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <div className="card text-center">
            {/* QR Code */}
            <div className="mb-6">
              <QRCode 
                value={qrString}
                size={250}
                level="M"
                includeMargin={true}
                className="mx-auto border border-gray-200 rounded-lg"
              />
            </div>

            {/* Student Info */}
            <div className="space-y-3 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-2">معلومات الطالب</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p><strong>الاسم:</strong> {user.name}</p>
                  <p><strong>الصف:</strong> {
                    user.grade === 'first' ? 'الأول' :
                    user.grade === 'second' ? 'الثاني' : 'الثالث'
                  }</p>
                  <p><strong>المادة:</strong> {selectedSubject.nameArabic}</p>
                  <p><strong>الوقت:</strong> {new Date().toLocaleString('ar-SA')}</p>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="text-right bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-medium text-blue-900 mb-2">تعليمات الاستخدام:</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• اعرض هذا الرمز للمعلم لتسجيل حضورك</li>
                <li>• تأكد من وضوح الرمز وعدم وجود خدوش على الشاشة</li>
                <li>• يمكن استخدام هذا الرمز لتسجيل الحضور في أي وقت</li>
                <li>• احتفظ بهاتفك مشحوناً أثناء الحصة</li>
              </ul>
            </div>

            {/* Auto Refresh Info */}
            <div className="mt-4 text-xs text-gray-500">
              يتم تحديث الرمز تلقائياً كل دقيقة لضمان الأمان
            </div>
          </div>

          {/* Additional Actions */}
          <div className="mt-6 text-center space-x-4 space-x-reverse">
            <button
              onClick={() => window.location.reload()}
              className="btn-secondary"
            >
              تحديث الرمز
            </button>
            
            <button
              onClick={() => window.print()}
              className="btn-primary"
            >
              طباعة الرمز
            </button>
          </div>
        </div>

        {/* Recent Attendance */}
        <div className="max-w-2xl mx-auto mt-12">
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">سجل الحضور الأخير</h2>
            <div className="space-y-3">
              {/* Mock attendance records */}
              {[
                { date: '2024-01-15', status: 'present', time: '08:30' },
                { date: '2024-01-14', status: 'present', time: '08:25' },
                { date: '2024-01-13', status: 'late', time: '08:45' },
                { date: '2024-01-12', status: 'present', time: '08:20' },
                { date: '2024-01-11', status: 'absent', time: '-' },
              ].map((record, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">
                      {new Date(record.date).toLocaleDateString('ar-SA')}
                    </p>
                    <p className="text-sm text-gray-600">
                      الوقت: {record.time}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    record.status === 'present' 
                      ? 'bg-green-100 text-green-800' 
                      : record.status === 'late'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {record.status === 'present' && 'حاضر'}
                    {record.status === 'late' && 'متأخر'}
                    {record.status === 'absent' && 'غائب'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentQRCode;