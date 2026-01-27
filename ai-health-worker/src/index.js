export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Serve UI on GET /
    if (request.method === "GET" && url.pathname === "/") {
      return new Response(getHtmlPage(), {
        headers: { "Content-Type": "text/html; charset=UTF-8" },
      });
    }

    // AI endpoint: POST /suggest
    if (request.method === "POST" && url.pathname === "/suggest") {
      return handleSuggest(request, env);
    }

    return new Response("Not found", { status: 404 });
  },
};

// --------- /suggest handler using Workers AI ----------
async function handleSuggest(request, env) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400);
  }

  const symptoms = (body.symptoms || "").trim();
  if (!symptoms) {
    return json({ error: "Please enter symptoms." }, 400);
  }

  try {
    // Call Workers AI – model name can be changed later if needed
    const resp = await env.AI.run("@cf/meta/llama-3-8b-instruct", {
      messages: [
        {
          role: "system",
          content: `
You are a cautious health triage assistant.
You MUST reply with STRICT JSON ONLY, no extra text.
JSON format:

{
  "triage": "minor | moderate | urgent",
  "otc": ["string", "string"],
  "self_care": ["string", "string"],
  "red_flags": ["string", "string"],
  "disclaimer": "string"
}

- "triage" must be exactly one of: "minor", "moderate", "urgent".
- Do NOT include backticks.
- Do NOT include explanations.
- Do NOT wrap JSON in any other text.
          `.trim(),
        },
        {
          role: "user",
          content: `Symptoms: ${symptoms}`,
        },
      ],
    });

    // Workers AI returns { response: "..." } for chat models
    const raw = (resp.response || "").trim();
    let data;

    try {
      data = JSON.parse(raw);
    } catch (e) {
      const match = raw.match(/\{[\s\S]*\}/);
      if (!match) {
        console.error("Failed to parse AI JSON:", e);
        return json({ error: "Bad AI response format" }, 502);
      }
      try {
        data = JSON.parse(match[0]);
      } catch (inner) {
        console.error("Failed to parse extracted AI JSON:", inner);
        return json({ error: "Bad AI response format" }, 502);
      }
    }

    // Defaults
    data.triage ??= "moderate";
    data.otc ??= [];
    data.self_care ??= [];
    data.red_flags ??= [];
    data.disclaimer ??=
      "This is general information, not medical advice. See a clinician for personalized care.";

    const allowed = ["minor", "moderate", "urgent"];
    if (!allowed.includes(String(data.triage).toLowerCase())) {
      data.triage = "moderate";
    }

    return json({
      triage: data.triage,
      otc: data.otc,
      self_care: data.self_care,
      red_flags: data.red_flags,
      disclaimer: data.disclaimer,
    });
  } catch (e) {
    console.error("Workers AI error:", e);
    return json({ error: "AI request failed" }, 500);
  }
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

// --------- Simple HTML UI (you can fancy it up later) ----------
function getHtmlPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>AI Health Assistant</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      background: #f4f8ff;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 24px;
    }
    h1 { margin-bottom: 8px; }
    textarea {
      width: 600px;
      max-width: 95vw;
      height: 120px;
      padding: 10px;
      border-radius: 8px;
      border: 1px solid #c9d1e0;
    }
    button {
      margin-top: 12px;
      padding: 10px 18px;
      border-radius: 8px;
      border: none;
      background: #0d6efd;
      color: white;
      font-weight: 600;
      cursor: pointer;
    }
    button:disabled { opacity: 0.6; cursor: not-allowed; }
    pre {
      margin-top: 20px;
      width: 600px;
      max-width: 95vw;
      background: #fff;
      border-radius: 10px;
      padding: 16px;
      box-shadow: 0 4px 14px rgba(0,0,0,0.06);
      white-space: pre-wrap;
    }
  </style>
</head>
<body>
  <h1>AI Health Assistant</h1>
  <p>Enter your symptoms and get a triage suggestion (informational only):</p>
  <textarea id="symptoms" placeholder="e.g. cough, fever, sore throat"></textarea><br />
  <button id="btn" onclick="ask()">Get Suggestion</button>

  <pre id="out"></pre>

  <script>
    async function ask() {
      const out = document.getElementById("out");
      const btn = document.getElementById("btn");
      const symptoms = document.getElementById("symptoms").value.trim();

      if (!symptoms) {
        out.textContent = "Please enter symptoms.";
        return;
      }

      btn.disabled = true;
      out.textContent = "Thinking...";

      try {
        const res = await fetch("/suggest", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ symptoms })
        });

        const data = await res.json();
        out.textContent = JSON.stringify(data, null, 2);
      } catch (err) {
        out.textContent = "Error: " + err.message;
      } finally {
        btn.disabled = false;
      }
    }
  </script>
</body>
</html>`;
}
