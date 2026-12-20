const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: [
    "https://YOUR-USERNAME.github.io"
  ]
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    name: "CineAI",
    version: "3.0",
    status: "Backend Ready",
    aiConnected: false
  });
});

app.post("/api/generate", (req, res) => {
  const { prompt, mode, duration, ratio } = req.body;

  if (!prompt || !mode) {
    return res.status(400).json({
      error: "Prompt and mode are required"
    });
  }

  res.json({
    success: true,
    message: "Project request received",
    project: { prompt, mode, duration, ratio },
    generationStatus: "demo"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("CineAI Backend running on port " + PORT);
});
