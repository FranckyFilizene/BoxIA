import React, { useState } from 'react'
import { FaRegUser } from "react-icons/fa";
import { LuMessageSquare } from "react-icons/lu";
import axios from 'axios';
import { MdOutlineMailOutline, MdSend } from "react-icons/md";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [erreur, setErreur] = useState('');
  const [success, setSuccess] = useState('');

  const handleSend = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErreur("Veuillez remplir tous les champs.");
      return;
    }
    setErreur('');
    setSuccess('');
    setIsLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/contact', formData);
      if (res.data.success) {
        setSuccess("Votre message a été envoyé avec succès!");
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi :", error);
      const messageErreur = error.response?.data?.error || "Une erreur est survenue lors de l'envoi.";
      setErreur(messageErreur);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // 🎯 flex-col par défaut (mobile) et flex-row sur PC (md:) + gestion saine des paddings (py-20)
    <section id='contact' className='min-h-screen flex flex-col md:flex-row justify-center items-center gap-10 py-20 px-4 md:px-10 bg-slate-950 text-white'>
      
      {/* BLOC TEXTE DE GAUCHE */}
      <div className='flex justify-center items-center md:items-start tracking-tighter w-full md:w-[50%] flex-col gap-3 relative text-center md:text-left'>
        <div className='absolute hidden md:block w-24 h-1 bg-sky-500 top-0 left-0'></div>
        <h2 className='text-4xl font-bold pt-4'>Nous Contacter</h2>
        <p className='font-light text-slate-400 leading-relaxed text-sm md:text-base'>
          Une question, une demande ou <br className='hidden md:block' />
          un retour ? Écrivez-nous, nous <br className='hidden md:block' />
          vous répondrons rapidement.
        </p>
      </div>

      {/* BLOC FORMULAIRE DE DROITE */}
      <div className='w-full md:w-[50%] max-w-lg flex justify-center rounded-2xl border border-slate-800 items-center bg-slate-900 p-4 shadow-2xl'>
        <form className='w-full space-y-4' onSubmit={handleSend}>

          {/* NOM ET EMAIL : Alignés sur PC, l'un sur l'autre sur mobile */}
          <div className='flex flex-col sm:flex-row gap-4 w-full'>
            <div className='flex border border-slate-700 bg-slate-950 w-full rounded-xl h-12 justify-start gap-2 px-3 items-center focus-within:border-sky-500 transition-colors'>
              <FaRegUser className='text-slate-500' />
              <input
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                type="text"
                value={formData.name}
                placeholder='Votre nom'
                className='w-full outline-none bg-transparent text-base text-white' 
              />
            </div>
            
            <div className='flex border border-slate-700 bg-slate-950 w-full rounded-xl h-12 justify-start gap-2 px-3 items-center focus-within:border-sky-500 transition-colors'>
              <MdOutlineMailOutline className='text-slate-500' />
              <input
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                type="email"
                value={formData.email}
                placeholder='Votre email'
                className='w-full outline-none bg-transparent text-base text-white' 
              />
            </div>
          </div>

          {/* TEXTAREA TEXTE */}
          <div className='flex border border-slate-700 bg-slate-950 w-full rounded-xl h-36 justify-start gap-2 p-3 focus-within:border-sky-500 transition-colors'>
            <LuMessageSquare size={20} className='text-slate-500 mt-0.5' />
            <textarea
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              value={formData.message}
              className='w-full resize-none text-base outline-none bg-transparent text-white h-full'
              placeholder='Votre message...'></textarea>
          </div>

          {/* BOUTON ENVOYER SÉCURISÉ */}
          <div className='w-full'>
            <button 
              type="submit" 
              disabled={isLoading}
              className='flex font-bold justify-center items-center cursor-pointer rounded-xl duration-300 w-full py-3 gap-2 bg-sky-500 hover:bg-sky-600 text-white disabled:opacity-50 disabled:cursor-not-allowed text-sm shadow-lg shadow-sky-500/20 active:scale-95'
            >
              <MdSend />
              {isLoading ? 'Envoi en cours...' : 'Envoyer le message'}
            </button>
          </div>

          {/* MESSAGES D'ALERTE DYNAMIQUES */}
          <div className='w-full'>
            {success && <p className='text-green-400 bg-green-500/10 border border-green-500/30 text-center rounded-xl p-3 text-xs font-medium'>{success}</p>}
            {erreur && <p className='text-red-400 bg-red-500/10 border border-red-500/30 text-center rounded-xl p-3 text-xs font-medium'>{erreur}</p>}
          </div>
        </form>
      </div>

    </section>
  )
}

export default Contact