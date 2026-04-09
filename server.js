const express = require("express");
const cors = require("cors");
const axios = require("axios");
const cheerio = require("cheerio");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Analyzer is running");
});

app.post("/analyze", async (req, res) => {
  try {
    let { url } = req.body;

    if (!url.startsWith("http")) {
      url = "https://" + url;
    }

    const response = await axios.get(url);
    const html = response.data;
    const $ = cheerio.load(html);

    const title = $("title").text() || "Missing";
    const meta = $('meta[name="description"]').attr("content") || "Missing";
    const h1 = $("h1").length;

    res.json({
      score: 70,
      summary: "Basic analysis complete.",
      strengths: ["Site loads", "Has structure"],
      recommendations: ["Improve SEO", "Add better headings"],
      checks: {
        title,
        metaDescription: meta,
        h1Count: h1,
        https: url.startsWith("https")
      }
    });

  } catch (err) {
    res.status(500).json({ error: "Could not analyze site" });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));