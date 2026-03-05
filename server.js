const express = require("express");
const path = require("path");
const ytdlp = require("yt-dlp-exec");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/download", async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.json({ error: "No URL provided" });
  }

  try {
    const output = await ytdlp(url, {
      getUrl: true,
      noWarnings: true,
      noCheckCertificates: true,
      preferFreeFormats: true,
      youtubeSkipDashManifest: true,

      addHeader: [
        "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
        "Accept-Language: en-US,en;q=0.9"
      ]
    });

    let videoUrl;

    if (Array.isArray(output)) {
      videoUrl = output[0];
    } else {
      videoUrl = output;
    }

    res.json({ videoUrl });

  } catch (err) {
    console.error("yt-dlp error:", err);
    res.status(500).json({ error: "Failed to fetch reel." });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});