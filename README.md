# AI Health Assistant

## Overview

This project is an AI-powered health information assistant built using Cloudflare Workers and Workers AI. Users can enter their symptoms through a web interface and receive general health information and self-care suggestions.

The purpose of this project is to explore how artificial intelligence and cloud computing can be used to make health information more accessible.

## Features

- Simple and easy-to-use web interface.
- Accepts symptoms entered by the user.
- Generates responses using the Llama 3 AI model.
- Provides general information about symptom severity.
- Suggests possible self-care options.
- Highlights symptoms that may require medical attention.
- Returns structured JSON responses.
- Uses a serverless backend through Cloudflare Workers.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Cloudflare Workers
- Cloudflare Workers AI
- Llama 3
- Wrangler CLI
- Vitest

## Installation and Setup

### Requirements

- Node.js and npm
- Git
- Cloudflare account with Workers AI access

Clone the repository:

```bash
git clone https://github.com/VarshitNandamuri/cloudflare-ai-health-assistant.git
```

Navigate to the project folder:

```bash
cd cloudflare-ai-health-assistant/ai-health-worker
```

Install the required dependencies:

```bash
npm install
```

Log in to Cloudflare:

```bash
npx wrangler login
```

## How to Run

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

Enter symptoms in the web interface and submit them to receive an AI-generated response.

## How It Works

1. The user enters symptoms through the web interface.
2. The frontend sends the information to the Cloudflare Worker.
3. The Worker processes the request using Workers AI.
4. The AI model generates a structured response.
5. The response is displayed to the user along with a medical disclaimer.

## Example Usage

Example input:

"I have a mild headache and feel tired."

The application is designed to provide:

- General information about symptom severity.
- Possible self-care suggestions.
- Possible over-the-counter options.
- Warning signs that may require medical attention.
- A medical disclaimer.

The response may vary depending on the symptoms entered and the AI model.

## Live Demo

https://ai-health-worker.varshitnandamuri.workers.dev

## Testing

Run the available tests using:

```bash
npm test
```

The application can also be tested manually by checking that:

- The web interface loads correctly.
- Users can enter and submit symptoms.
- The application returns a response.
- The response is displayed correctly.
- A medical disclaimer is included.

## Deployment

To deploy the application to Cloudflare Workers, run:

```bash
npm run deploy
```

## What I Learned

Through this project, I learned how to connect an AI model to a web application and work with serverless computing. I also gained experience with JavaScript, API requests, JSON responses, and cloud deployment.

## Future Improvements

- Improve the user interface.
- Add better input validation.
- Improve error handling.
- Improve accessibility on mobile devices.
- Add more automated tests.
- Improve the reliability of AI-generated responses.

## Disclaimer

This project is intended for educational and informational purposes only. AI-generated responses may be inaccurate and should not be used for medical diagnosis or treatment decisions. Users should consult a qualified healthcare professional for medical concerns.

## Author

Sai Varshit Nandamuri

Computer Science Student at the University of Maryland, Baltimore County (UMBC).
