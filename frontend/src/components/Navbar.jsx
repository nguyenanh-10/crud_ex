import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  const linkClass = (path) => {
    const base = "px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors";
    return isActive(path)
      ? `${base} bg-slate-100 text-slate-900`
      : `${base} text-slate-600 hover:text-slate-950 hover:bg-slate-50`;
  };

  return (
    <nav className="bg-white border-b border-slate-200 px-6 py-4 mb-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Link to="/" className="font-bold text-lg text-slate-900 tracking-tight flex items-center gap-2">
            <span className="w-6 h-6 bg-slate-900 rounded text-white flex items-center justify-center text-sm">C</span>
            CrudCraft
          </Link>
          <span className="text-xs text-slate-400 font-normal">| Bài tập thực hành</span>
        </div>

        <div className="flex items-center space-x-1">
          <Link to="/" className={linkClass('/')}>
            Sản phẩm
          </Link>
        </div>

        <div className="hidden md:flex items-center space-x-1.5 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full text-slate-600">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
          <span className="text-[11px] font-medium">H2 Database</span>
        </div>
      </div>
    </nav>
  );
}
