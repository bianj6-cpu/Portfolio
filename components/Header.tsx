import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
      <div className="flex justify-between items-center px-6 md:px-12 h-20 md:h-24 max-w-[1920px] mx-auto">
        {/* Brand Logo - Mix Typography */}
        <Link to="/" className="flex items-baseline text-2xl md:text-3xl lg:text-4xl select-none group">
          <span className="font-sans font-black tracking-tight text-black group-hover:opacity-80 transition-opacity">
            BIANJ
          </span>
          <span className="font-serif italic font-normal ml-1 text-black group-hover:opacity-80 transition-opacity">
            DESIGN
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="flex space-x-8 md:space-x-12">
          <Link 
            to="/" 
            className="text-xs md:text-sm font-sans uppercase tracking-[0.2em] text-gray-800 hover:text-black hover:underline underline-offset-4 transition-all"
          >
            Work
          </Link>
          <Link 
            to="/about" 
            className="text-xs md:text-sm font-sans uppercase tracking-[0.2em] text-gray-800 hover:text-black hover:underline underline-offset-4 transition-all"
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;