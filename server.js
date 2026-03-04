const express = require("express");
const path = require("path");

const ytdlp = require("yt-dlp-exec");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Download route
app.post("/download", async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.json({ error: "No URL" });
  }

  try {
    const output = await ytdlp(url, {
      getUrl: true,
      noWarnings: true,
      noCheckCertificates: true,
      preferFreeFormats: true,
      youtubeSkipDashManifest: true
    });

    /*
      yt-dlp-exec returns:
      - string (single url)
      - or array of urls
    */

    let videoUrl;

    if (Array.isArray(output)) {
      videoUrl = output[0];
    } else {
      videoUrl = output;
    }

    res.json({ videoUrl });

  } catch (err) {
    console.error("yt-dlp error:", err);
    res.status(500).json({ error: "Failed" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});