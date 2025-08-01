import React, { useState, useRef, useEffect } from 'react';
import type { useParams } from 'react-router-dom';
import type { BrowserMultiFormatReader } from '@zxing/library';
import type { useSubject } from '../../context/SubjectContext';
import type { QRCodeData, AttendanceRecord } from '../../types';
import Header from '../shared/Header';
import ClassSelector from './ClassSelector';
import LoadingSpinner from '../shared/LoadingSpinner';
import type { toast } from 'react-toastify';

const TeacherAttendance: React.FC = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const { selectedSubject, selectedGrade, setSelectedGrade, getSubjectById } = useSubject();
  const [isScanning, setIsScanning] = useState(false);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const codeReader = useRef<BrowserMultiFormatReader | null>(null);

  useEffect(() => {
    if (subjectId && !selectedSubject) {
      const subject = getSubjectById(subjectId);
      // Handle subject not found
    }
  }, [subjectId, selectedSubject, getSubjectById]);

  useEffect(() => {
    // Load attendance records when grade changes
    if (selectedGrade) {
      loadAttendanceRecords();
    }
  }, [selectedGrade]);

  const loadAttendanceRecords = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock attendance data
    const mockRecords: AttendanceRecord[] = [
      {
        id: '1',
        studentId: 'student1',
        subjectId: subjectId!,
        lectureId: 'lecture1',
        date: new Date().toISOString().split('T')[0],
        status: 'present',
        timestamp: new Date().toISOString()
      },
      // Add more mock records...
    ];
    
    setAttendanceRecords(mockRecords);
    setIsLoading(false);
  };

  const startScanning = async () => {
    try {
      setIsScanning(true);
      
      if (!codeReader.current) {
        codeReader.current = new BrowserMultiFormatReader();
      }

      const videoInputDevices = await codeReader.current.listVideoInputDevices();
      
      if (videoInputDevices.length === 0) {
        toast.error('لا توجد كاميرا متاحة');
        setIsScanning(false);
        return;
      }

      const selectedDeviceId = videoInputDevices[0].deviceId;

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { deviceId: selectedDeviceId }
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }

      // Start scanning
      codeReader.current.decodeFromVideoDevice(selectedDeviceId, videoRef.current!, (result, err) => {
        if (result) {
          handleQRCodeScanned(result.getText());
        }
        if (err && !(err instanceof Error)) {
          console.warn(err);
        }
      });

    } catch (error) {
      console.error('Error starting scanner:', error);
      toast.error('حدث خطأ في تشغيل الماسح');
      setIsScanning(false);
    }
  };

  const stopScanning = () => {
    if (codeReader.current) {
      codeReader.current.reset();
    }
    
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    
    setIsScanning(false);
  };

  const handleQRCodeScanned = async (qrText: string) => {
    try {
      const qrData: QRCodeData = JSON.parse(qrText);
      
      // Validate QR data
      if (!qrData.studentId || !qrData.subjectId) {
        toast.error('رمز QR غير صالح');
        return;
      }

      if (qrData.subjectId !== subjectId) {
        toast.error('هذا الرمز لمادة أخرى');
        return;
      }

      // Check if already marked present today
      const today = new Date().toISOString().split('T')[0];
      const existingRecord = attendanceRecords.find(
        record => record.studentId === qrData.studentId && record.date === today
      );

      if (existingRecord) {
        toast.warning('تم تسجيل حضور هذا الطالب مسبقاً اليوم');
        return;
      }

      // Mark attendance
      const newRecord: AttendanceRecord = {
        id: Date.now().toString(),
        studentId: qrData.studentId,
        subjectId: qrData.subjectId,
        lectureId: 'current-lecture',
        date: today,
        status: 'present',
        timestamp: new Date().toISOString()
      };

      setAttendanceRecords(prev => [newRecord, ...prev]);
      toast.success('تم تسجيل الحضور بنجاح!');
      
      // Auto stop scanning after successful scan
      setTimeout(() => {
        stopScanning();
      }, 1000);

    } catch (error) {
      console.error('Error parsing QR code:', error);
      toast.error('رمز QR غير صالح');
    }
  };

  const handleGradeSelect = (grade: any) => {
    setSelectedGrade(grade);
  };

  if (!selectedSubject) {
    return <LoadingSpinner message="جاري تحميل بيانات المادة..." />;
  }

  const todayRecords = attendanceRecords.filter(
    record => record.date === new Date().toISOString().split('T')[0]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            تسجيل الحضور - {selectedSubject.nameArabic}
          </h1>
          <p className="text-gray-600">
            امسح QR Code الخاص بالطالب لتسجيل حضوره
          </p>
        </div>

        <ClassSelector 
          availableGrades={selectedSubject.grades}
          onGradeSelect={handleGradeSelect}
        />

        {selectedGrade && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* QR Scanner */}
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-4">ماسح QR Code</h2>
              
              {!isScanning ? (
                <div className="text-center py-8">
                  <div className="w-24 h-24 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-4xl">📱</span>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    ابدأ مسح رموز QR
                  </h3>
                  <p className="text-gray-600 mb-4">
                    اضغط على الزر أدناه لتشغيل الكاميرا وبدء مسح رموز الطلاب
                  </p>
                  <button
                    onClick={startScanning}
                    className="btn-primary"
                  >
                    تشغيل الماسح
                  </button>
                </div>
              ) : (
                <div>
                  <div className="relative mb-4">
                    <video
                      ref={videoRef}
                      className="w-full rounded-lg"
                      style={{ maxHeight: '300px' }}
                    />
                    <div className="absolute inset-0 border-2 border-blue-500 rounded-lg pointer-events-none">
                      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-blue-500"></div>
                      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-blue-500"></div>
                      <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-blue-500"></div>
                      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-blue-500"></div>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-4">
                      وجه الكاميرا نحو رمز QR الخاص بالطالب
                    </p>
                    <button
                      onClick={stopScanning}
                      className="btn-secondary"
                    >
                      إيقاف الماسح
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Today's Attendance */}
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                حضور اليوم ({todayRecords.length})
              </h2>
              
              {isLoading ? (
                <LoadingSpinner size="small" message="جاري تحميل البيانات..." />
              ) : todayRecords.length > 0 ? (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {todayRecords.map((record) => (
                    <div key={record.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">
                          طالب #{record.studentId.slice(-4)}
                        </p>
                        <p className="text-sm text-gray-600">
                          {new Date(record.timestamp!).toLocaleTimeString('ar-SA')}
                        </p>
                      </div>
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                        حاضر
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-gray-400 text-4xl mb-2">📋</div>
                  <p className="text-gray-600">لم يتم تسجيل أي حضور بعد</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Manual Attendance (Optional) */}
        {selectedGrade && (
          <div className="mt-8">
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-4">تسجيل الحضور يدوياً</h2>
              <p className="text-gray-600 mb-4">
                يمكنك أيضاً تسجيل الحضور يدوياً للطلاب الذين لا يملكون رمز QR
              </p>
              
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="رقم الطالب أو الاسم"
                  className="form-input flex-1"
                />
                <button className="btn-primary">
                  تسجيل حضور
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherAttendance;