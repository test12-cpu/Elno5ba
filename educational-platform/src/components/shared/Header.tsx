import React from 'react';
import type { useAuth } from '../../context/AuthContext';
import type { useSubject } from '../../context/SubjectContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { selectedSubject, clearSelection } = useSubject();

  const handleLogout = () => {
    clearSelection();
    logout();
  };

  return (
    <header className="bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Title */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-blue-600">
                المنصة التعليمية
              </h1>
            </div>
            {selectedSubject && (
              <div className="mr-4 pr-4 border-r border-gray-300">
                <span className="text-sm text-gray-500">المادة:</span>
                <span className="mr-2 font-medium text-gray-900">
                  {selectedSubject.nameArabic}
                </span>
              </div>
            )}
          </div>

          {/* User Info and Actions */}
          {user && (
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="flex items-center">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500">
                    {user.role === 'teacher' ? 'معلم' : 'طالب'}
                    {user.grade && ` - ${user.grade === 'first' ? 'الصف الأول' : user.grade === 'second' ? 'الصف الثاني' : 'الصف الثالث'}`}
                  </p>
                </div>
                <div className="mr-3 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-sm font-medium text-blue-600">
                    {user.name.charAt(0)}
                  </span>
                </div>
              </div>
              
              <button
                onClick={handleLogout}
                className="text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors"
              >
                تسجيل الخروج
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;