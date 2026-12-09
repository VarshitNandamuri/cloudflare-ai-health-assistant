# AI Health Assistant

## Overview

This project is an AI-powered health information assistant built using Cloudflare Workers and Workers AI. Users can enter their symptoms through a simple web interface and receive general health information and self-care suggestions.

The goal of this project is to explore how artificial intelligence and cloud computing can be used to make health information more accessible.

This application is intended for educational purposes and is not a replacement for professional medical advice.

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

- JavaScript
- HTML
- CSS
- Cloudflare Workers
- Cloudflare Workers AI
- Llama 3
- Wrangler CLI
- Node.js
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

Start the local development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

Enter a symptom in the web interface and submit it to receive an AI-generated response.

## How It Works

1. The user enters symptoms through the web interface.
2. The frontend sends the information to the Cloudflare Worker.
3. The Worker processes the request using Workers AI.
4. The AI model generates a structured response.
5. The response is displayed on the web interface along with a medical disclaimer.

## Example Usage

Example input:

"I have a mild headache and feel tired."

The application is designed to return information such as:

- Symptom severity
- General self-care suggestions
- Possible over-the-counter options
- Warning signs that may require medical attention
- Medical disclaimer

The actual response may vary depending on the input and the AI model.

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

Through this project, I learned how to connect an AI model to a web application, work with serverless computing, and handle structured responses using JavaScript.

I also gained experience using Cloudflare Workers, API requests, and cloud deployment tools.

## Future Improvements

- Improve the user interface.
- Add better input validation and error handling.
- Improve accessibility on mobile devices.
- Add more automated tests.
- Improve the reliability and safety of AI-generated responses.

## Disclaimer

This application is for educational and informational purposes only. AI-generated responses may be inaccurate and should not be used for medical diagnosis or treatment decisions. Always consult a qualified healthcare professional for medical concerns.

## Author

Sai Varshit Nandamuri

Computer Science Student at the University of Maryland, Baltimore County (UMBC).
