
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

Tu m'as demandé :
"${message.trim()}"

Je suis actuellement en mode démonstration.
Mon interface fonctionne, mais mon intelligence artificielle
n'est pas encore connectée.

Bientôt, je pourrai t'aider avec tes cours de mathématiques,
physique, français, arabe et anglais !
  `;

  res.json({ answer });
});

app.listen(port, () => {
  console.log(`StudyPro AI démarre sur le port ${port}`);
});
