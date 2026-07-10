import React from 'react';
import { Bot, Menu } from 'lucide-react';
import { useState } from 'react';
import { MdClose } from 'react-icons/md';

export default function Navbar() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0  w-full z-50 bg-[#0b1329]/80 backdrop-blur-md border-b border-[#1e293b] px-6 py-4 flex justify-between items-center text-white">
      {/* Logo */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
        <Bot className="w-7 h-7 text-sky-600 animate-pulse" />
        <span className="text-xl font-bold tracking-wider bg-linear-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
          BoxIA
        </span>
      </div>

      {/* Liens de Navigation */}
      <div className=" hidden md:flex items-center gap-8 font-medium">
        <button
          onClick={() => scrollToSection('hero')}
          className="hover:text-sky-400 transition-colors duration-200 text-sm"
        >
          Accueil
        </button>
        <button
          onClick={() => scrollToSection('features')}
          className="hover:text-sky-400 transition-colors duration-200 text-sm"
        >
          Fonctionnalités
        </button>
        <button
          onClick={() => scrollToSection('contact')}
          className="hover:text-sky-400 transition-colors duration-200 text-sm"
        >
          Contact
        </button>
      </div>

      <div className={isOpen ? (`absolute bg-slate-800 w-full p-5 md:hidden flex flex-col top-[63px] right-0 items-center gap-8 font-medium
      `):(`hidden`)}>
        <button
          onClick={() => scrollToSection('hero')}
          className="hover:text-sky-400 transition-colors duration-200 text-sm"
        >
          Accueil
        </button>
        <button
          onClick={() => scrollToSection('features')}
          className="hover:text-sky-400 transition-colors duration-200 text-sm"
        >
          Fonctionnalités
        </button>
        <button
          onClick={() => scrollToSection('contact')}
          className="hover:text-sky-400 transition-colors duration-200 text-sm"
        >
          Contact
        </button>
        <button
          onClick={() => scrollToSection('contact')}
          className="bg-linear-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 px-4 py-2 rounded-lg text-sm font-semibold shadow-lg shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-0.5"
        >
          Essayer BoxIA
        </button>
      </div>

      {/* Bouton d'action rapide */}
      <div className='hidden md:flex'>
        <button
          onClick={() => scrollToSection('contact')}
          className="bg-linear-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 px-4 py-2 rounded-lg text-sm font-semibold shadow-lg shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-0.5"
        >
          Essayer BoxIA
        </button>
      </div>
      <div className='md:hidden flex' onClick={() => setIsOpen(!isOpen)}>
        {!isOpen ?
          (<Menu size={30} />) : (<MdClose size={30} />)}
      </div>
    </nav>
  );
}