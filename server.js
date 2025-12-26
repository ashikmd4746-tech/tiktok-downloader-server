const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Test route
app.get("/", (req, res) => {
  res.send("Server is running ✅");
});

// TikTok download API
app.post("/api/download", async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ error: "No TikTok URL provided" });
    }

    // Free public TikTok API (tikwm)
    const apiUrl = `https://tikwm.com/api/?url=${encodeURIComponent(url)}`;

    const response = await fetch(apiUrl);
    const data = await response.json();

    if (!data || data.code !== 0) {
      return res.status(400).json({ error: "Unable to fetch video" });
    }

    res.json({
      success: true,
      video: data.data.play,     // no-watermark video
      music: data.data.music,    // audio
      cover: data.data.cover
    });

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});