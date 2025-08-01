
import type { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import type { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import type { AuthProvider } from './context/AuthContext';
import type { SubjectProvider } from './context/SubjectContext';
import ProtectedRoute from './components/shared/ProtectedRoute';

// Auth Components
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';

// Teacher Components
import SubjectSelector from './components/teacher/SubjectSelector';
import TeacherDashboard from './components/teacher/TeacherDashboard';
import TeacherAttendance from './components/teacher/TeacherAttendance';

// Student Components
import StudentSubjectSelect from './components/student/StudentSubjectSelect';
import StudentDashboard from './components/student/StudentDashboard';
import StudentQRCode from './components/student/StudentQRCode';

function App() {
  return (
    <div className="App" dir="rtl">
      <AuthProvider>
        <SubjectProvider>
          <Router>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<LoginForm />} />
              <Route path="/register" element={<RegisterForm />} />
              
              {/* Default redirect */}
              <Route path="/" element={<Navigate to="/login" replace />} />
              
              {/* Teacher Routes */}
              <Route 
                path="/teacher/select-subject" 
                element={
                  <ProtectedRoute requiredRole="teacher">
                    <SubjectSelector />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/teacher/subject/:subjectId/dashboard" 
                element={
                  <ProtectedRoute requiredRole="teacher">
                    <TeacherDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/teacher/subject/:subjectId/attendance" 
                element={
                  <ProtectedRoute requiredRole="teacher">
                    <TeacherAttendance />
                  </ProtectedRoute>
                } 
              />
              
              {/* Placeholder routes for other teacher features */}
              <Route 
                path="/teacher/subject/:subjectId/lectures" 
                element={
                  <ProtectedRoute requiredRole="teacher">
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">إدارة المحاضرات</h2>
                        <p className="text-gray-600">هذه الميزة قيد التطوير</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/teacher/subject/:subjectId/exams" 
                element={
                  <ProtectedRoute requiredRole="teacher">
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">إدارة الاختبارات</h2>
                        <p className="text-gray-600">هذه الميزة قيد التطوير</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/teacher/subject/:subjectId/files" 
                element={
                  <ProtectedRoute requiredRole="teacher">
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">إدارة الملفات</h2>
                        <p className="text-gray-600">هذه الميزة قيد التطوير</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/teacher/subject/:subjectId/students" 
                element={
                  <ProtectedRoute requiredRole="teacher">
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">قائمة الطلاب</h2>
                        <p className="text-gray-600">هذه الميزة قيد التطوير</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                } 
              />
              
              {/* Student Routes */}
              <Route 
                path="/student/select-subject" 
                element={
                  <ProtectedRoute requiredRole="student">
                    <StudentSubjectSelect />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student/subject/:subjectId/dashboard" 
                element={
                  <ProtectedRoute requiredRole="student">
                    <StudentDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student/subject/:subjectId/qr" 
                element={
                  <ProtectedRoute requiredRole="student">
                    <StudentQRCode />
                  </ProtectedRoute>
                } 
              />
              
              {/* Placeholder routes for other student features */}
              <Route 
                path="/student/subject/:subjectId/lectures" 
                element={
                  <ProtectedRoute requiredRole="student">
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">المحاضرات</h2>
                        <p className="text-gray-600">هذه الميزة قيد التطوير</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student/subject/:subjectId/attendance" 
                element={
                  <ProtectedRoute requiredRole="student">
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">سجل الحضور</h2>
                        <p className="text-gray-600">هذه الميزة قيد التطوير</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student/subject/:subjectId/exams" 
                element={
                  <ProtectedRoute requiredRole="student">
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">الاختبارات</h2>
                        <p className="text-gray-600">هذه الميزة قيد التطوير</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student/subject/:subjectId/files" 
                element={
                  <ProtectedRoute requiredRole="student">
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">المواد والملفات</h2>
                        <p className="text-gray-600">هذه الميزة قيد التطوير</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                } 
              />
              
              {/* 404 Route */}
              <Route 
                path="*" 
                element={
                  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                    <div className="text-center">
                      <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
                      <p className="text-gray-600 mb-4">الصفحة المطلوبة غير موجودة</p>
                      <a href="/" className="btn-primary">العودة للرئيسية</a>
                    </div>
                  </div>
                } 
              />
            </Routes>
            
            {/* Toast Notifications */}
            <ToastContainer
              position="top-center"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={true}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
            />
          </Router>
        </SubjectProvider>
      </AuthProvider>
    </div>
  );
}

export default App;
