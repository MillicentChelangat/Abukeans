import React, { useEffect, useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { COLORS } from '../constants/colors';
import { Moon, Sun } from 'lucide-react'; // optional icons

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem('theme') === 'dark'
  );

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <header className="bg-white dark:bg-gray-900 shadow-lg sticky top-0 z-50">
      {/* Top bar */}
     <div style={{ backgroundColor: COLORS.primary }} className="text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4">
              
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-0 sm:px-0 lg:px-0">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.jpg"
                alt="Abukeans Investment Ltd"
                className="h-16 w-auto"
                   />

         <div className="flex flex-col leading-tight">
               <span className="text-lg font-bold">
                Abukeans
               </span>

               <span className="text-medium text-gray-700 font-medium">
                Investment Ltd
              </span>
        </div>
            </div>
          </div>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-14">
            <a href="#home" className="text-gray-700 dark:text-gray-300 hover:text-amber-800 dark:hover:text-amber-800 font-medium transition-colors">Home</a>
            <a href="#about" className="text-gray-700 dark:text-gray-300 hover:text-amber-800 dark:hover:text-amber-800 font-medium transition-colors">About Us</a>
            <a href="#services" className="text-gray-700 dark:text-gray-300 hover:text-amber-800 dark:hover:text-amber-800 font-medium transition-colors">Services</a>
            <a href="#projects" className="text-gray-700 dark:text-gray-300 hover:text-amber-800 dark:hover:text-amber-800 font-medium transition-colors">Projects</a>
            <a href="#solutions" className="text-gray-700 dark:text-gray-300 hover:text-amber-800 dark:hover:text-amber-800 font-medium transition-colors">Solutions</a>
            <a href="#contact" className="text-gray-700 dark:text-gray-300 hover:text-amber-800 dark:hover:text-amber-800 font-medium transition-colors">Contact</a>
             <button
                  onClick={() => setDarkMode(!darkMode)}
                  
                  aria-label="Toggle dark mode"
                >
                  {darkMode ? (
                    <Sun className="w-5 h-5 text-yellow-400" />
                  ) : (
                    <Moon className="w-5 h-5 text-gray-800" />
                  )}
                </button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-amber-800"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 dark:text-gray-300 hover:text-amber-800 dark:hover:text-amber-800 font-medium">Home</a>
              <a href="#about" className="text-gray-700 dark:text-gray-300 hover:text-amber-800 dark:hover:text-amber-800 font-medium">About Us</a>
              <a href="#services" className="text-gray-700 dark:text-gray-300 hover:text-amber-800 dark:hover:text-amber-800 font-medium">Services</a>
              <a href="#projects" className="text-gray-700 dark:text-gray-300 hover:text-amber-800 dark:hover:text-amber-800 font-medium">Projects</a>
              <a href="#solutions" className="text-gray-700 dark:text-gray-300 hover:text-amber-800 dark:hover:text-amber-800 font-medium">Solutions</a>
              <a href="#contact" className="text-gray-700 dark:text-gray-300 hover:text-amber-800 dark:hover:text-amber-800 font-medium">Contact</a>

                   {/* Dark/Light Mode Icon in Mobile Menu */}
                    <button
                         onClick={() => setDarkMode(!darkMode)}
                         aria-label="Toggle dark mode"
                       >
                         {darkMode ? (
                           <Sun className="w-5 h-5 text-yellow-400" />
                         ) : (
                           <Moon className="w-5 h-5 text-gray-800" />
                         )}
                       </button>
            </nav>
          </div>
        )}
      </div>
      
    </header>
  );
};

export default Header;
