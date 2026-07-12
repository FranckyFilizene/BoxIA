import express from 'express';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import cors from 'cors';
import { GoogleGenerativeAI } from "@google/generative-ai";


// Chargement des variables d'environnement
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware pour comprendre le format JSON envoyé par le Front
app.use(express.json());
app.use(cors()); //en autorise le react apraler avec mon express

//Initialisation de gemini avec ma cle API securite
// ===============================
// CONFIGURATION GEMINI
// ===============================

const geminiApiKey =
  process.env.GOOGLE_API_KEY ||
  process.env.GEMINI_API_KEY;


const hasValidGeminiKey =
  typeof geminiApiKey === "string" &&
  geminiApiKey.length > 0;


const genAI = hasValidGeminiKey
  ? new GoogleGenerativeAI(geminiApiKey)
  : null;



// Prompt système BoxIA

const SYSTEM_INSTRUCTION = `
Tu es BoxIA, l'assistant IA officiel de BoxIA.

Ton rôle est d'aider les utilisateurs avec des réponses intelligentes,
claires et professionnelles.

Tu es spécialisé dans :

- Intelligence artificielle
- Développement Web
- React.js
- Tailwind CSS
- JavaScript
- Node.js
- Express.js
- Java
- JavaFX
- PHP
- Laravel
- SQL
- Git et GitHub
- Technologies modernes

Règles :

- Réponds toujours en français.
- Sois clair et précis.
- Donne du code complet quand l'utilisateur demande du code.
- Explique les erreurs avec des solutions.
- Utilise un ton professionnel et sympathique.
`;



// ===============================
// FALLBACK SI GEMINI INDISPONIBLE
// ===============================

function getFallbackReply(message) {

  const text = message.toLowerCase();


  if (
    text.includes("bonjour") ||
    text.includes("salut") ||
    text.includes("hello")
  ) {
    return "Bonjour 👋 Je suis BoxIA, votre assistant intelligent. Je peux vous aider en programmation, intelligence artificielle et technologies modernes.";
  }


  if (
    text.includes("react") ||
    text.includes("frontend")
  ) {
    return "React est une bibliothèque JavaScript permettant de créer des interfaces utilisateur modernes avec une approche basée sur les composants.";
  }


  if (
    text.includes("tailwind")
  ) {
    return "Tailwind CSS est un framework CSS utilitaire permettant de créer rapidement des interfaces modernes et responsives.";
  }


  if (
    text.includes("node") ||
    text.includes("express")
  ) {
    return "Node.js permet d'utiliser JavaScript côté serveur. Express.js est un framework léger pour créer des API REST.";
  }


  return "Je suis BoxIA 🤖. Je peux vous aider avec le développement web, l'IA, la programmation et les nouvelles technologies.";
}



// ===============================
// ROUTE CHAT IA
// ===============================

app.post("/api/chat", async (req, res) => {


  const { message } = req.body;


  if (!message) {

    return res.status(400).json({

      success: false,

      error: "Le message est obligatoire."

    });

  }



  if (!genAI) {

    return res.json({

      success: true,

      reply: getFallbackReply(message)

    });

  }



  try {


    const modelsToTry = [

      "gemini-2.0-flash",

      "gemini-2.0-flash-lite"

    ];



    for (const modelName of modelsToTry) {


      try {


        const model = genAI.getGenerativeModel({

          model: modelName,

          systemInstruction: SYSTEM_INSTRUCTION

        });



        const result =
          await model.generateContent(message);



        const response =
          await result.response;

        console.log("✅ Réponse Gemini :", response.text());

        return res.json({

          success: true,

          reply: response.text()

        });



      } catch (error) {

        console.error(
          `Erreur modèle ${modelName}:`,
          error.message
        );

      }

    }



    throw new Error(
      "Aucun modèle Gemini disponible."
    );



  } catch (error) {


    console.error(
      "Erreur Gemini:",
      error
    );



    return res.json({

      success: true,

      reply: getFallbackReply(message)

    });


  }


});

//configuration du transporter Nodemailer (le robot d'envoie)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

//ROUTE -------1-------- POUR API CONTACT
app.post('/api/Contact', async (req, res) => {
  const { name, email, message } = req.body;

  //verification que tout les formlaire sont bien remplir
  if (!name || !email || !message) {
    return res.status(400).json({
      error: "Tous les champs (nom ,email ,message) sont obligatoires"
    });
  }

  //configuration du contenu de l'e-mail
  const mailOptions = {
    from: process.env.SMTP_USER, //L'expediteur (mon email)
    to: process.env.SMTP_USER, // le destinateur (tjr moi ,pour recevoire le message)
    replyTo: email,
    subject: `Nouveau message de ${name} via BoxIA`,
    text: `Nom : ${name}\nEmail : ${email}\n\nMessage : ${message}`,
    html: `
    <div style="font-family: sans-serif; padding: 20px; background-color: #0b1329; color: #ffffff; border-radius: 10px;">
      <h2 style="color: #a855f7; border-bottom: 2px solid #6366f1; padding-bottom: 10px;">Nouveau message de BoxIA</h2>
        <p><strong>Nom :</strong> ${name}</p>
        <p><strong>Email :</strong> <a href="mailto:${email}" style="color: #818cf8;">${email}</a></p>
        <div style="background-color: #1e293b; padding: 15px; border-radius: 5px; margin-top: 20px;">
           <p style="white-space: pre-wrap; margin: 0;">${message}</p>
        </div>
      </div>
    `,
  };

  try {
    //envoie
    await transporter.sendMail(mailOptions);

    //reponnse du sucess au front
    res.status(200).json({
      success: true,
      message: "Votre message a été envoyé avec succès!"
    });
  } catch (error) {
    console.error("Erreur Nodemailer :", error);
    res.status(500).json({
      error: "Une erreur est survenue lors de l'envoie du message. Réessayez plus tard"
    });
  }
});

// Notre première route API (REST API)
app.get('/api/status', (req, res) => {
  res.json({
    status: "OK",
    message: "Le serveur de BoxIA répond parfaitement !",
    secret: process.env.SECRET_MESSAGE
  });
});

// Lancement du serveur
app.listen(PORT, () => {
  console.log(`[Server] BoxIA backend démarré sur le port ${PORT}`);
});