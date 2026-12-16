
import express from "express";
import OpenAI from "openai";
import "dotenv/config";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({ error: "Écris une question." });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: "La connexion à l'assistant n'est pas configurée.",
      });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions:
        "Tu es StudyPro AI, un assistant pédagogique. Explique clairement, simplement et aide les élèves à comprendre leurs cours.",
      input: message.trim(),
    });

    res.json({ answer: response.output_text });
  } catch (error) {
    console.error("Erreur API :", error.message);
    res.status(500).json({
      error: "Une erreur est survenue. Réessaie plus tard.",
    });
  }
});

app.listen(port, () => {
  console.log(`StudyPro AI démarre sur le port ${port}`);
});
