import React from 'react'
import { Bot } from 'lucide-react';
import { FaFacebook, FaGithub, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    // Utilisation d'une balise <footer> sémantique avec fond sombre et bordure haute discrète
    <footer className='w-full bg-slate-950 text-white border-t border-slate-900 py-12 px-6 md:px-10 font-sans'>
      
      {/* Conteneur principal centré */}
      <div className='max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-4'>
        
        {/* BLOC 1 : LOGO & SLOGAN */}
        <div className='flex flex-col gap-2'>
          <div className='flex items-center gap-2'>
            <Bot className="w-6 h-6 text-sky-500 animate-pulse" />
            <span className="text-lg font-bold tracking-wider bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
              BoxIA
            </span>
          </div>
          <p className='text-slate-400 text-sm leading-relaxed max-w-[200px]'>
            L'IA au service de votre quotidien.
          </p>
        </div>

        {/* BLOC 2 : LIENS RAPIDES (CORRIGÉS POUR TES ANCRES) */}
        <div className='flex flex-col gap-2'>
          <h4 className='font-bold text-sm uppercase tracking-wider text-slate-300'>Liens rapides</h4>
          <ul className='space-y-1.5'>
            <li>
              <a href="#Hero" className='no-underline text-sm text-slate-400 hover:text-sky-400 transition-colors'>Accueil</a>
            </li>
            <li>
              <a href="#features" className='no-underline text-sm text-slate-400 hover:text-sky-400 transition-colors'>Fonctionnalités</a>
            </li>
            <li>
              <a href="#contact" className='no-underline text-sm text-slate-400 hover:text-sky-400 transition-colors'>Contact</a>
            </li>
          </ul>
        </div>

        {/* BLOC 3 : RÉSEAUX SOCIAUX */}
        <div className='flex flex-col gap-3'>
          <h4 className='font-bold text-sm uppercase tracking-wider text-slate-300'>Suivez-nous</h4>
          <div className='flex gap-5 items-center'>
            <a href="#" className='text-slate-400 text-xl transition-all duration-300 hover:text-blue-500 hover:scale-110'><FaFacebook /></a>
            <a href="#" className='text-slate-400 text-xl transition-all duration-300 hover:text-green-500 hover:scale-110'><FaWhatsapp /></a>
            <a href="#" className='text-slate-400 text-xl transition-all duration-300 hover:text-indigo-400 hover:scale-110'><FaGithub /></a>
          </div>
        </div>

        {/* BLOC 4 : COPYRIGHT & CRÉDITS */}
        <div className='flex flex-col gap-1 md:text-right md:items-end justify-end'>
          <p className='text-xs text-slate-500'>© 2026 BoxIA. Tous droits réservés.</p>
          {/* Remplacement de ta ligne avec ton prénom (Francky ou Afzan) si tu veux signer proprement ton projet */}
          <p className='text-[10px] font-bold text-slate-500 uppercase tracking-widest'>
            Développé par <span className='text-sky-500/80'>Afzan</span>
          </p> 
        </div>

      </div>
    </footer>
  )
}

export default Footer