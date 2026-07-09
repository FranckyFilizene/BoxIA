import React from 'react'
import { SiGooglegemini } from "react-icons/si";
import { SiTheplanetarysociety } from "react-icons/si";
import { AiOutlineThunderbolt } from "react-icons/ai";
import { MdOutlineSecurity } from "react-icons/md";

const Hero = () => {
  return (
    <section id='Hero' className='h-screen relative flex text-white justify-center items-center py-2 px-6 md:px-10 overflow-hidden bg-slate-950'>
      
      {/* TEXTE DE GAUCHE : S'affiche au-dessus de l'image sur mobile grâce au z-10 */}
      <div className='w-full md:w-[50%] h-full flex justify-center flex-col space-y-6 p-2 z-10'>
        
        <div className='flex text-[10px] gap-1 items-center justify-center bg-slate-800 w-40 rounded-md p-2 border border-slate-700'>
          <SiGooglegemini className='text-yellow-400' />
          <p>Nouvelle génération d'IA</p>
        </div>

        <div className='w-full'>
          <h1 className='text-4xl md:text-5xl font-bold mb-3 leading-tight tracking-tight'>
            Propulsez votre <br />
            quotidien avec <span className='text-sky-500'>BoxIA</span>
          </h1>
          <p className='text-[13px] md:text-sm text-slate-400 max-w-md leading-relaxed'>
            L'intelligence artificielle rapide, précise et accessible à tous. <br />
            Posez vos questions, obtenez des réponses claires <br />
            et gagnez du temps chaque jour.
          </p>
        </div>

        {/* BOUTONS AVEC ANCRES # POUR LE SCROLL */}
        <div className='flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full'>
          <a 
            href="#contact" 
            className='flex justify-center items-center gap-2 bg-sky-600 px-5 py-3 font-bold rounded-md text-white hover:bg-sky-700 active:scale-95 duration-300 cursor-pointer text-sm text-center shadow-lg shadow-sky-600/10'
          >
            <SiTheplanetarysociety />
            Tester gratuitement
          </a>
          
          <a 
            href="#features" 
            className='flex justify-center items-center px-5 py-3 border border-slate-700 rounded-md hover:border-sky-500 hover:bg-slate-900 active:scale-95 cursor-pointer font-bold duration-300 text-white text-sm text-center'
          >
            Découvrir les fonctionnalités
          </a>
        </div>

        {/* BADGES */}
        <div className='flex flex-wrap items-center gap-4 w-full pt-4 border-t border-slate-900'>
          <div className='flex items-center justify-center gap-1.5 text-[12px] text-slate-300'>
            <AiOutlineThunderbolt size={16} className="text-yellow-400" />
            <p>Réponses instantanées</p>
          </div>
          <div className='flex items-center justify-center gap-1.5 text-[12px] text-slate-300'>
            <MdOutlineSecurity size={16} className='text-green-400' />
            <p>Sécurisé & privé</p>
          </div>
          <div className='flex items-center justify-center gap-1.5 text-[12px] text-slate-300'>
            <SiGooglegemini size={14} className="text-sky-400" />
            <p>Propulsé par Gemini</p>
          </div>
        </div>
      </div>

      {/* IMAGE RESPONSIVE :
          - Mobile : absolue au centre, opacité 10% (Arrière-plan)
          - PC (md:) : statique à droite, opacité 100%
      */}
      <div className='absolute md:static inset-0 flex justify-center items-center w-full md:w-[50%] h-full opacity-10 md:opacity-100 pointer-events-none md:pointer-events-auto transition-all duration-500 p-4 z-0 md:z-10'>
        <img 
          src="/logoia.png" 
          alt="LogoIA" 
          className='w-[70%] sm:w-[50%] md:w-[85%] max-w-md object-contain drop-shadow-[0_0_35px_rgba(14,165,233,0.15)]' 
        />
      </div>

    </section>
  )
}

export default Hero