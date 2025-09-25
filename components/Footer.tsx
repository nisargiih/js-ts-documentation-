import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="flex-shrink-0 px-4 sm:px-6 py-4 border-t border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-center text-sm text-slate-500 dark:text-slate-400">
      <p>&copy; {new Date().getFullYear()} JS & TS Documentation. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
