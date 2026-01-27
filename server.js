require("dotenv").config();

const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const OpenAI = require("openai");

const app = express();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// ---- AI route ----
app.post("/suggest", async (req, res) => {
  const { symptoms } = req.body || {};

  if (!symptoms || !symptoms.trim()) {
    return res.status(400).json({ error: "Please enter symptoms." });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // or any other model you have access to
      messages: [
        {
          role: "system",
          content: `
You are a cautious health triage assistant.
You MUST reply with STRICT JSON ONLY, no extra text.
The JSON format is:

{
  "triage": "mild | moderate | severe | emergency",
  "otc": ["string", "string"],
  "self_care": ["string", "string"],
  "red_flags": ["string", "string"],
  "disclaimer": "string"
}

Do NOT include backticks. Do NOT include explanations.
        `.trim(),
        },
        {
          role: "user",
          content: `Symptoms: ${symptoms}`,
        },
      ],
      temperature: 0.2,
    });

    const raw = completion.choices[0].message.content.trim();
    console.log("RAW AI RESPONSE:", raw);

    let data;

    // Try to parse JSON safely
    try {
      data = JSON.parse(raw);
    } catch (e) {
      // If model wrapped it in text, try to extract the JSON part
      const match = raw.match(/\{[\s\S]*\}/);
      if (match) {
        data = JSON.parse(match[0]);
      } else {
        console.error("Failed to parse AI JSON:", e);
        return res.status(502).json({ error: "Bad AI response format" });
      }
    }

    // Basic sanity defaults
    data.triage ??= "moderate";
    data.otc ??= [];
    data.self_care ??= [];
    data.red_flags ??= [];
    data.disclaimer ??=
      "This is general information, not medical advice. See a clinician for personalized care.";

    res.json(data);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message || "AI request failed" });
  }
});

// ---- Start server ----
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
