const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Server status
app.get("/", (req, res) => {
  res.json({
    success: true,
    name: "CineAI Backend",
    message: "CineAI API is running!",
    version: "1.0.0"
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "online",
    service: "CineAI"
  });
});

// Video generation API
app.post("/api/generate", async (req, res) => {
  try {
    const { prompt, mode } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({
        success: false,
        error: "Please enter a video prompt."
      });
    }

    const selectedMode = mode || "text-to-video";

    const project = {
      id: "cineai-" + Date.now(),
      prompt: prompt.trim(),
      mode: selectedMode,
      status: "pending",
      message: "Request received successfully.",
      createdAt: new Date().toISOString()
    };

    return res.status(200).json({
      success: true,
      message: "CineAI received your video request!",
      project: project
    });

  } catch (error) {
    console.error("Generation Error:", error);

    return res.status(500).json({
      success: false,
      error: "Internal server error."
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "API route not found."
  });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`CineAI server running on port ${PORT}`);
});
