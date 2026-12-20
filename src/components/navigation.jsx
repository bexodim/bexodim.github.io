import React, { useState } from 'react';
import { Menu, X } from 'lucide-react'; // Import icons for mobile menu
import { useSectionNavigator } from './utils/scrollnavigator'

export function Navigation() {
  const { scrollToSection } = useSectionNavigator();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-[#3B432B] text-white">
      {/* Desktop Navigation */}
      <div className="max-w-6xl mx-auto px-4 ">
        <div className="hidden md:flex justify-center gap-20 font-black text-xl py-6 items-end">
          <a
            href="#connect"
            onClick={(e) => scrollToSection('connect', e)}
            className="hover:opacity-80 transition-opacity">
            CONNECT
          </a>
          <a href="#" className="hover:opacity-80 transition-opacity text-2xl">
            BEXODIM
          </a>
          <a href="https://linkedin.com/in/bexodim" target="_blank" className="hover:opacity-80 transition-opacity">
            RESUME
          </a>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex justify-between items-center py-4">
          <a href="#" className="text-xl font-extrabold">
            BEXODIM
          </a>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="flex flex-col items-center gap-4 py-4">
            <a
              href="#connect"
              className="w-full text-center py-2 hover:bg-[#4B543B] transition-colors"
              onClick={(e) => {
                setIsMenuOpen(false);
                scrollToSection('connect', e);}}
            >
              CONNECT
            </a>
            <a
              href="https://linkedin.com/in/bexodim"
              className="w-full text-center py-2 hover:bg-[#4B543B] transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              RESUME
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
