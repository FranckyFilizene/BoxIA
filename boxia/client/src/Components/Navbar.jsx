import React from 'react';
import { Bot } from 'lucide-react';

export default function Navbar() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0b1329]/80 backdrop-blur-md border-b border-[#1e293b] px-6 py-4 flex justify-between items-center text-white">
      {/* Logo */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
        <Bot className="w-7 h-7 text-purple-500 animate-pulse" />
        <span className="text-xl font-bold tracking-wider bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
          BoxIA
        </span>
      </div>

      {/* Liens de Navigation */}
      <div className="flex items-center gap-8 font-medium">
        <button 
          onClick={() => scrollToSection('hero')} 
          className="hover:text-purple-400 transition-colors duration-200 text-sm"
        >
          Accueil
        </button>
        <button 
          onClick={() => scrollToSection('features')} 
          className="hover:text-purple-400 transition-colors duration-200 text-sm"
        >
          Fonctionnalités
        </button>
        <button 
          onClick={() => scrollToSection('contact')} 
          className="hover:text-purple-400 transition-colors duration-200 text-sm"
        >
          Contact
        </button>
      </div>

      {/* Bouton d'action rapide */}
      <div>
        <button 
          onClick={() => scrollToSection('contact')}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 px-4 py-2 rounded-lg text-sm font-semibold shadow-lg shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-0.5"
        >
          Essayer BoxIA
        </button>
      </div>
    </nav>
  );
}