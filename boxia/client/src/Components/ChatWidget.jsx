import React, { useEffect, useRef, useState } from 'react';
import { BsChatDotsFill } from "react-icons/bs";
import { MdClose } from 'react-icons/md';
import { GoDotFill } from "react-icons/go";
import { Bot, SendIcon } from 'lucide-react';
import axios from 'axios';
import { FaUser } from 'react-icons/fa';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef(null);
  const [message, setMessages] = useState([
    { text: "Bonjour ! Comment puis-je t'aider aujourd'hui ?", sender: "ia" }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  // 🎯 Récupération dynamique de l'URL du Backend (En ligne ou Local)
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [message]);

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!inputMessage.trim() || isLoading) return;

    const userText = inputMessage;
    setMessages((prev) => [...prev, { text: userText, sender: "user" }]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // 🎯 Utilisation de l'URL dynamique ici
      const res = await axios.post(`${API_URL}/api/chat`, { message: userText });
      if (res.data.reply) {
        setMessages((prev) => [...prev, { text: res.data.reply, sender: "ia" }]);
      }
    } catch (error) {
      console.error("Erreur Chatbot :", error);
      setMessages((prev) => [...prev, { text: "Désolé, j'ai du mal à me connecter à mon cerveau. Réessaye ?", sender: "ia" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='fixed bottom-6 right-6 z-50 flex flex-col-reverse items-end gap-4 font-sans'>
      {/* BOUTON BULLE FLOTTANTE */}
      <div onClick={() => setIsOpen(!isOpen)} className='bg-sky-500 hover:bg-sky-600 text-white shadow-lg shadow-sky-500/20 active:scale-95 transition-all flex justify-center items-center w-14 h-14 cursor-pointer rounded-full'>
        {!isOpen ? <BsChatDotsFill size={26} /> : <MdClose size={26} />}
      </div>

      {/* BOÎTE DE CHAT */}
      {isOpen && (
        <div className='w-[350px] h-[450px] flex flex-col border border-slate-800 rounded-2xl shadow-2xl overflow-hidden'>
          {/* HEADER */}
          <header className='bg-slate-900 border-b border-slate-800 flex justify-between items-center p-3'>
            <div className='flex items-center gap-2'>
              <div className='relative flex items-center justify-center bg-slate-800 p-1.5 rounded-lg border border-slate-700'>
                <Bot className='text-sky-400 w-5 h-5' />
                <GoDotFill className='text-green-500 absolute -top-1 -right-1 text-sm animate-pulse' />
              </div>
              <div>
                <h4 className='font-bold text-white text-sm flex items-center gap-1'>BoxIA</h4>
                <p className='text-[11px] text-slate-400'>Assistant en ligne</p>
              </div>
            </div>
            <MdClose onClick={() => setIsOpen(false)} size={22} className="text-slate-400 hover:text-red-400 cursor-pointer transition-colors" />
          </header>

          {/* ZONE DES MESSAGES */}
          <div className='bg-slate-950 flex-1 overflow-y-auto p-4 space-y-4 flex flex-col custom-scrollbar'>
            {message.map((msg, index) => (
              msg.sender === 'ia' ? (
                <div key={index} className='w-full flex justify-start gap-2 items-end'>
                  <div className='bg-slate-800 p-2 rounded-lg text-sky-400 border border-slate-700 h-fit'>
                    <Bot size={18} />
                  </div>
                  <div className='bg-slate-800 text-slate-100 rounded-2xl rounded-tl-none max-w-[75%] p-3 text-sm leading-relaxed whitespace-pre-line'>
                    {msg.text}
                  </div>
                </div>
              ) : (
                <div key={index} className='w-full flex justify-end gap-2 items-end'>
                  <div className='bg-sky-500 text-white rounded-2xl rounded-tr-none max-w-[75%] p-3 text-sm leading-relaxed'>
                    {msg.text}
                  </div>
                  <div className='bg-sky-500 p-2 rounded-lg text-white h-fit'>
                    <FaUser size={14} />
                  </div>
                </div>
              )
            ))}

            {/* CHARGEMENT VISUEL */}
            {isLoading && (
              <div className='w-full flex justify-start gap-2 items-end animate-pulse'>
                <div className='bg-slate-800 p-2 rounded-lg text-sky-400 border border-slate-700 h-fit'>
                  <Bot size={18} />
                </div>
                <div className='bg-slate-800 text-slate-400 rounded-2xl rounded-tl-none p-3 text-xs italic'>
                  BoxIA réfléchit...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* FOOTER (INPUT AVEC TEXT-BASE CONTRE LE ZOOM MOBILE) */}
          <footer className='bg-slate-900 p-3 border-t border-slate-800'>
            <form onSubmit={handleSendMessage} className='flex w-full items-center px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 focus-within:border-sky-500 transition-colors gap-2'>
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder={isLoading ? "BoxIA écrit..." : "Posez votre question..."}
                disabled={isLoading}
                className='bg-transparent text-base outline-none text-white w-full disabled:opacity-50' 
              />
              <button type="submit" disabled={isLoading} className='disabled:opacity-30'>
                <SendIcon className='text-sky-400 hover:text-sky-300 cursor-pointer w-5 h-5 transition-colors' />
              </button>
            </form>
          </footer>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;