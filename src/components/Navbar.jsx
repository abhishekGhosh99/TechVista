import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Features", href: "#features" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 shadow-2xl shadow-purple-900/30 backdrop-blur-xl border-b border-purple-800/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex-shrink-0 flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-cyan-500 via-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg md:text-xl shadow-lg shadow-cyan-500/40">
              T
            </div>
            <span className="text-xl md:text-2xl font-bold font-heading text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-indigo-400 sm:inline">
              TechVista
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-purple-200 font-medium rounded-lg transition-all duration-300 hover:bg-purple-800/40 hover:shadow-md hover:text-cyan-300 text-sm lg:text-base font-sans"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 via-purple-500 to-indigo-600 text-white font-medium rounded-xl hover:shadow-xl hover:shadow-cyan-500/30 transition-all duration-300 transform hover:scale-105 text-sm lg:text-base font-heading">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-purple-800/40 transition-colors duration-200 text-purple-300"
          >
            {isOpen ? (
              <HiX className="w-6 h-6" />
            ) : (
              <HiMenu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-purple-800/30 mt-2 bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl shadow-2xl shadow-purple-900/50">
            <div className="flex flex-col gap-2 p-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-4 py-3 text-purple-200 font-medium rounded-lg transition-all duration-300 hover:bg-purple-700/40 hover:text-cyan-300 text-sm font-sans"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <button className="w-full mt-2 px-4 py-3 bg-gradient-to-r from-cyan-500 via-purple-500 to-indigo-600 text-white font-medium rounded-xl hover:shadow-lg transition-all duration-300 text-sm font-heading">
                Get Started
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
