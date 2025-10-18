
import React from 'react';
import type { User, Role } from '../types';
import { BriefcaseIcon, UserIcon } from './icons/Icons';

interface HeaderProps {
  currentUser: User;
  onRoleChange: (role: Role) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentUser, onRoleChange }) => {
  return (
    <header className="bg-surface shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <BriefcaseIcon className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-primary">JobBoard AI</h1>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-text-secondary hidden md:block">
            Viewing as: <span className="font-semibold text-text-primary">{currentUser.name} ({currentUser.role})</span>
          </span>
          <div className="flex items-center bg-slate-200 rounded-full p-1">
            <button
              onClick={() => onRoleChange('student')}
              className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors duration-300 ${
                currentUser.role === 'student' ? 'bg-primary text-white shadow' : 'text-text-secondary hover:bg-slate-300'
              }`}
            >
              Student
            </button>
            <button
              onClick={() => onRoleChange('recruiter')}
              className={`px-3 py-1 text-sm font-semibold rounded-full transition-colors duration-300 ${
                currentUser.role === 'recruiter' ? 'bg-primary text-white shadow' : 'text-text-secondary hover:bg-slate-300'
              }`}
            >
              Recruiter
            </button>
          </div>
          <UserIcon className="h-8 w-8 text-text-secondary bg-slate-200 rounded-full p-1"/>
        </div>
      </div>
    </header>
  );
};
