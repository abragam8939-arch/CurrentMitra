# ⚡ CurrentMitra

### Your electricity, made simple.

CurrentMitra is a multilingual, voice-first electricity assistant designed to make electricity-related information easier to understand and access.

It focuses on people who struggle with high electricity bills, power interruptions, or complicated mobile applications.

## 🌍 Supported Languages

- English
- தமிழ் (Tamil)
- हिन्दी (Hindi)

## ✨ Features

- 🎙️ Voice-based interaction
- 💬 Text-based questions and responses
- 🔊 Multilingual voice responses
- 💡 Electricity bill awareness and explanations
- ⚡ Energy-saving suggestions
- 🔌 Power interruption and safety guidance
- 📱 Simple, accessible user interface

## 🛠️ Technology Stack

- React.js
- Vite
- JavaScript
- CSS
- Web Speech API
- Edge TTS (pre-generated Tamil audio)
- Docker
- Nginx

## 🚀 Run Locally

Requirements:
- Node.js
- npm

Clone the repository:

```bash
git clone https://github.com/abragam8939-arch/CurrentMitra.git
```

Enter the project directory:

```bash
cd CurrentMitra
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🐳 Run Using Docker

Make sure Docker Desktop is running.

Build and start:

```bash
docker compose up --build -d
```

Open:

```text
http://localhost:8080
```

To stop:

```bash
docker compose down
```

## 🔊 Tamil Voice Generation

Tamil voice responses use pre-generated audio files.

To generate them again, install Python and Edge TTS:

```bash
python -m pip install edge-tts
```

Then run:

```bash
python generate_tamil_audio.py
```

The generated audio files are stored in the `public` directory.

## ⚙️ Project Limitations

- Responses are generated using local rule-based logic.
- The current prototype does not connect to live electricity-board systems.
- It does not retrieve real-time outage information or calculate official electricity bills.
- Speech recognition depends on browser support and permissions.
- Tamil audio files are included in the repository.

## 🎯 Vision

To make electricity information more accessible through simple, multilingual voice interaction, especially for people who find traditional digital services difficult to use.

---

**CurrentMitra — Making electricity easier for everyone.**