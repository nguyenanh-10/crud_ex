import React from 'react';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <main className="max-w-7xl w-full mx-auto px-4 md:px-8">
        {children}
      </main>
    </div>
  );
}
