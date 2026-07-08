import React from 'react';
import './App.css'
import './index.css'
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import ChatWidget from './Components/ChatWidget';
import Features from './Components/Features';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
function App() {

  return (
   <div className='min-h-screen bg-[#0b1329] text-slate-100 selection:bg-purple-500 selection:text-white font-sans scroll-smooth '>
    <Navbar/>

    <main className='pt-16'>
      <Hero/>
      <Features/>
      <Contact/>
    </main>

    <ChatWidget/>

    <Footer/>

   </div>
  )
}

export default App
