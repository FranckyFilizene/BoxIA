import React from 'react'
import { featuresData } from '../Data/DataFeatures'
import Card from './Card'

const Features = () => {
  return (
    // 🎯 Ajout de id='features' pour l'ancre et passage en min-h-screen avec padding pour le responsive
    <section id='features' className='min-h-screen flex justify-center items-center w-full bg-slate-950 py-20 px-4 md:px-10'>
      <div className='max-w-6xl mx-auto w-full'>
        
        <h2 className='text-4xl font-bold text-center text-white mb-12 tracking-tight'>
          Pourquoi choisir <span className='text-sky-400'>BoxIA</span> ?
        </h2>

        {/* Ta grille parfaitement responsive (1 colonne sur mobile, 3 colonnes sur PC) */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {
            featuresData.map((item, index) => (
              <Card
                key={index}
                Titre={item.Titre}
                Description={item.Description}
                icon={item.icon}
                style={item.style}
              />
            ))
          }
        </div>
        
      </div>
    </section>
  )
}

export default Features