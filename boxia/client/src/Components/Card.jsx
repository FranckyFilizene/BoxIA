import React from 'react'
import { GiBrain } from "react-icons/gi";
import { AiOutlineDesktop } from "react-icons/ai";
import { MdEmail } from 'react-icons/md';

const Card = ({ Titre, Description, icon: Icon, style }) => {
    return (
            <div className="bg-[#121c38]/50 border border-slate-800 hover:border-sky-500 rounded-2xl p-6 transform hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4">

                {/* 1. Conteneur de l'icône */}
                <div className="w-fit">
                    {/* On affiche l'icône dynamique avec le style CSS du tableau */}
                    <Icon className={style} />
                </div>

                {/* 2. Le Titre */}
                <h3 className="text-xl font-bold text-white tracking-wide">
                    {Titre}
                </h3>

                {/* 3. La Description */}
                <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-line">
                    {Description}
                </p>

                <button>
                    
                </button>

            </div>
    )
}

export default Card
