# AI Health Assistant (Cloudflare Workers + Workers AI)

A lightweight AI-powered triage assistant built using **Cloudflare Workers**, **Workers AI**, and an **HTML frontend**. Users enter symptoms, and the Worker generates an informational triage response including:

- Severity level (minor / moderate / urgent)
- Possible OTC options
- Self-care recommendations
- Red-flag symptoms (seek urgent care if present)
- Disclaimer for safety

This project is purely informational and not intended for medical use or diagnostics.

---

## ✨ Features

✔ Cloudflare Workers backend  
✔ Workers AI (Llama 3 instruct) inference  
✔ Structured JSON output for predictable UI rendering  
✔ Safety-first responses & disclaimers  
✔ Fully serverless, deployable via Cloudflare  

---

## 🧰 Tech Stack

| Component | Tech |
|---|---|
| Backend | Cloudflare Workers (SSR template) |
| AI Model | Workers AI — Llama-3 instruct |
| Frontend | Vanilla HTML/CSS/JS |
| Workflow | Wrangler CLI |
| Hosting | Cloudflare Workers |

---

## 🚀 Demo

Live Worker URL:  
[`https://<your-worker-subdomain>.workers.dev/`](https://ai-health-worker.varshitnandamuri.workers.dev)

---

## 🛠️ Development

### Requirements

- Node.js 18+
- Wrangler CLI
- Cloudflare account (Workers AI enabled)

### Install dependencies

```sh
npm install
