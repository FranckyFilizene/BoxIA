import express, { text } from 'express';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';

// Chargement des variables d'environnement
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware pour comprendre le format JSON envoyé par le Front
app.use(express.json());
app.use(cors()); //en autorise le react apraler avec mon express

//Initialisation de gemini avec ma cle API securite
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY});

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

  try{
    //envoie
    await transporter.sendMail(mailOptions);

    //reponnse du sucess au front
    res.status(200).json({
      success : true,
      message : "Votre message a été envoyé avec succès!"
    });
  }catch(error){
    console.error("Erreur Nodemailer :", error);
    res.status(500).json({
      error : "Une erreur est survenue lors de l'envoie du message. Réessayez plus tard"
    });
  }
});

////ROUTE -------2-------- POUR API IA ASSISTANT
app.post('/api/chat', async(req ,res) => {
  const { message } = req.body;

  //Verification
  if(!message){
    return res.status(400).json({ error: "Le message ne peux pas être vide."});
  }

  try{
    //appel a l'ia gemini en utilisant le model recommande (gemini-2.5-flash)
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      //Mon instruction
      config: {
        systemInstruction : "Tu es l'assistant IA officel intégré dans l'application BoxIA. Tu es amical, expert en technologie et tu réponds de manière concise."

      }
    });

    //recuperation du text genere par l'IA
    const reply = response.text;

    //renvoi de la reponse struturée en JSON
    res.status(200).json({
      success : true,
      reply: reply
    });
  }catch(error){
    console.error("Erreur Gemini API : ", error);
    res.status(500).json({
      error: "L'assistant IA a rencontré un problème. Réessayez plus tard."
    })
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