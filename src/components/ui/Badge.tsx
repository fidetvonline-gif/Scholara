import React from 'react';

export function Badge({ children, variant = 'default' }: { children: React.ReactNode, variant?: 'default' | 'verified' | 'outline' }) {
  const variants = {
    default: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300",
    verified: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
    outline: "border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400",
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${variants[variant]}`}>
      {children}
    </span>
  );
}
