import express, { text } from 'express';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Chargement des variables d'environnement
dotenv.config();
console.log(process.env.GEMINI_API_KEY);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware pour comprendre le format JSON envoyé par le Front
app.use(express.json());
app.use(cors()); //en autorise le react apraler avec mon express

//Initialisation de gemini avec ma cle API securite
const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY.trim()
);

//configuration du transporter Nodemailer (le robot d'envoie)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '465'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

//ROUTE -------1-------- POUR API CONTACT
app.post('/api/contact', async (req, res) => {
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

////ROUTE -------2-------- POUR API IA ASSISTANT
// ROUTE API ASSISTANT IA
app.post("/api/chat", async (req, res) => {

  const { message } = req.body;


  if (!message) {
    return res.status(400).json({
      success: false,
      error: "Le message ne peut pas être vide."
    });
  }


  try {

    const model = genAI.getGenerativeModel({

      model: "gemini-2.0-flash",

      systemInstruction:
        `
        Tu es l'assistant IA officiel de BoxIA.

        Ton rôle est d'aider les utilisateurs avec des réponses
        courtes, professionnelles et utiles.

        Tu es spécialisé dans :
        - intelligence artificielle ;
        - développement web ;
        - technologies modernes.

        Réponds toujours de manière claire et concise.
        `

    });


    const result = await model.generateContent(message);


    const response = await result.response;


    const reply = response.text();


    return res.status(200).json({

      success: true,

      reply

    });


  } catch (error) {


    console.error("Erreur Gemini :", error);


    return res.status(500).json({

      success: false,

      error: error.message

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