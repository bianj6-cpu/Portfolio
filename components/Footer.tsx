import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-white py-12 px-6 md:px-12 border-t border-gray-100 mt-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end text-xs font-sans uppercase tracking-widest text-gray-500">
        <div>
          <p>© 2024 BIANJ DESIGN</p>
          <p className="mt-2">All Rights Reserved.</p>
        </div>
        <div className="mt-6 md:mt-0 flex gap-8">
          <a href="#" className="hover:text-black transition-colors">Instagram</a>
          <a href="#" className="hover:text-black transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-black transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;