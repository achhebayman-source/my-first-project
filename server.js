
import express from "express";
import OpenAI from "openai";

const app = express();
const port = process.env.PORT || 3000;

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Écris une question."
      });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: `
Tu es StudyPro AI, un assistant éducatif.
Tu aides les élèves, notamment ceux de 3AC.
Tu expliques les leçons simplement et étape par étape.
Tu aides en mathématiques, physique-chimie,
français, arabe, anglais et autres matières.
Tu adaptes tes explications au niveau de l'élève.
Tu restes bienveillant, pédagogique et encourageant.
      `,
      input: message.trim()
    });

    res.json({
      answer: response.output_text
    });

  } catch (error) {
    console.error("Erreur IA :", error.message);

    res.status(500).json({
      error: "StudyPro AI rencontre un problème. Réessaie."
    });
  }
});

app.listen(port, () => {
  console.log(`StudyPro AI démarre sur le port ${port}`);
});
