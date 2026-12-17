
import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", (req, res) => {
  const { message } = req.body;

  if (typeof message !== "string" || !message.trim()) {
    return res.status(400).json({
      error: "Écris une question."
    });
  }

  const answer = `
Bonjour ! Je suis StudyPro AI 📚

Ta question : ${message.trim()}

Je fonctionne actuellement en mode démonstration.

Je pourrai bientôt t'aider à comprendre :
- Les mathématiques
- La physique-chimie
- Le français
- L'arabe
- L'anglais

Merci d'utiliser StudyPro AI !
`;

  res.json({ answer });
});

app.listen(port, () => {
  console.log(`StudyPro AI démarre sur le port ${port}`);
});

