import React, { useState } from 'react';
import type { Link, Navigate } from 'react-router-dom';
import type { useAuth } from '../../context/AuthContext';
import type { RegisterData, Grade } from '../../types';
import type { GRADES } from '../../utils/constants';
import LoadingSpinner from '../shared/LoadingSpinner';
import type { toast } from 'react-toastify';

const RegisterForm: React.FC = () => {
  const { register, isAuthenticated, isLoading, user } = useAuth();
  const [formData, setFormData] = useState<RegisterData>({
    name: '',
    email: '',
    password: '',
    role: 'student',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated && user) {
    const redirectTo = user.role === 'teacher' ? '/teacher/select-subject' : '/student/select-subject';
    return <Navigate to={redirectTo} replace />;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.password) {
      toast.error('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    if (formData.role === 'student' && !formData.grade) {
      toast.error('يرجى اختيار الصف الدراسي');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('كلمة المرور يجب أن تكون على الأقل 6 أحرف');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const result = await register(formData);
      
      if (result.success) {
        toast.success('تم إنشاء الحساب بنجاح!');
      } else {
        toast.error(result.message || 'حدث خطأ في إنشاء الحساب');
      }
    } catch (error) {
      toast.error('حدث خطأ غير متوقع');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="جاري إنشاء حسابك..." />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            إنشاء حساب جديد
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            أو{' '}
            <Link
              to="/login"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              تسجيل الدخول إلى حساب موجود
            </Link>
          </p>
        </div>

        <div className="card">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="form-label">
                الاسم الكامل
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="form-input"
                placeholder="أدخل اسمك الكامل"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="email" className="form-label">
                البريد الإلكتروني
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="form-input"
                placeholder="أدخل بريدك الإلكتروني"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="password" className="form-label">
                كلمة المرور
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                className="form-input"
                placeholder="أدخل كلمة المرور (على الأقل 6 أحرف)"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="role" className="form-label">
                نوع المستخدم
              </label>
              <select
                id="role"
                name="role"
                required
                className="form-input"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="student">طالب</option>
                <option value="teacher">معلم</option>
              </select>
            </div>

            {formData.role === 'student' && (
              <div>
                <label htmlFor="grade" className="form-label">
                  الصف الدراسي
                </label>
                <select
                  id="grade"
                  name="grade"
                  required
                  className="form-input"
                  value={formData.grade || ''}
                  onChange={handleChange}
                >
                  <option value="">اختر الصف الدراسي</option>
                  {GRADES.map((grade) => (
                    <option key={grade.id} value={grade.id}>
                      {grade.nameArabic}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin ml-2"></div>
                    جاري إنشاء الحساب...
                  </div>
                ) : (
                  'إنشاء الحساب'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;