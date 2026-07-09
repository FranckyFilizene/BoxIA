import { GiBrain } from "react-icons/gi";
import { AiOutlineDesktop } from "react-icons/ai";
import { MdEmail } from 'react-icons/md';

export const featuresData = [
  {
    id: 1,
    Titre: "Assistant IA Intelligent",
    Description: "Profitez d'une IA ultra-rapide et précise grâce à la puissance de Gemini. Des réponses fiables, pertinentes et instantanées.",
    icon: GiBrain,
    style: "text-white bg-sky-600 rounded-2xl p-3 w-12 h-12",
    bouton : ""
  },
  {
    id: 2,
    Titre: "Interface Premium",
    Description: "Une interface moderne, épurée et confortable avec un mode sombre natif pour une expérience visuelle optimale.",
    icon: AiOutlineDesktop,
    style: "text-white bg-sky-600 rounded-2xl p-3 w-12 h-12"
  },
  {
    id: 3,
    Titre: "Contact Instantané",
    Description: "Une communication directe et rapide. Contactez-nous facilement par email depuis l'application.",
    icon: MdEmail,
    style: "text-white bg-sky-600 rounded-2xl p-3 w-12 h-12"
  }
];