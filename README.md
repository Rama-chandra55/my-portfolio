# Ramachandra J — AI Engineer Portfolio

A cosmic-themed interactive developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Three.js**, featuring a real-time **ORBIT** voice AI assistant powered by **LiveKit Agents**, live GitHub contribution analytics, and an **EmailJS** contact system.

---

## Highlights & Features

- **Interactive 3D AI Robot (`RobotCanvas`)** — Built with Three.js (`MeshStandardMaterial`, warm key light, violet rim light, cyan fill). Smoothly tracks the visitor's cursor, blinks autonomously, wanders calmly when idle, and reacts in real time to ORBIT's voice states (`connecting`, `listening`, `thinking`, `speaking`).
- **Cursor-Tracking Pill Button (`EyesButton`)** — Accessible pill button in the navbar whose pupils follow the cursor across the viewport, scale on proximity, blink periodically, and squeeze shut on press.
- **ORBIT Voice AI Assistant (`#lets-talk`)** — Real-time WebRTC voice conversation powered by **LiveKit Cloud Agents** (`livekit-client` + `livekit-server-sdk`) via a serverless `/api/livekit-token` endpoint, backed by custom **MCP tools** ([orbit-portfolio-mcp](https://github.com/Rama-chandra55/orbit-portfolio-mcp/tree/main/orbit-portfolio-mcp-vercel)) serving portfolio knowledge:
  - 4-minute LiveKit `AccessToken` TTL & automatic session cap
  - 60-second idle-silence auto-disconnect
  - Per-IP 24-hour rate limit (2 sessions/day) + `localStorage` guard
  - Clean disconnect on tab switch, window close, or unmount
- **Live GitHub Activity (`#activity`)** — Dynamic GitHub profile stats and a Neon Cyan `Jan–Dec` contribution graph using `react-github-calendar`.
- **Glassmorphism Bento UI** — Cursor-following radial spotlight cards across **About**, **Skills**, **Work**, **Projects** (**ClassPilot AI**, **HireFlow AI**), **Certifications** (Oracle, NPTEL IIT Madras, Coursera), and **Contact**.
- **EmailJS Contact Form (`#contact`)** — Validates and sends messages directly through `@emailjs/browser` with loading, success, and error states.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite, Tailwind CSS v4 |
| **3D Graphics** | Three.js |
| **Voice AI** | LiveKit Agents (`livekit-client`, `livekit-server-sdk`) |
| **MCP Tools** | Custom Model Context Protocol server ([orbit-portfolio-mcp](https://github.com/Rama-chandra55/orbit-portfolio-mcp/tree/main/orbit-portfolio-mcp-vercel)) |
| **GitHub Stats** | `react-github-calendar`, GitHub REST API |
| **Email** | `@emailjs/browser` |
| **Hosting** | Vercel (Static Frontend + `/api` Serverless Functions) |

---

## Local Development

### 1. Clone & Install
```bash
git clone https://github.com/Rama-chandra55/my-portfolio.git
cd my-portfolio
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the project root (never commit `.env` to Git):

```env
# LiveKit Agent (Server-side only — used by /api/livekit-token.js)
LIVEKIT_URL=wss://your-project-id.livekit.cloud
LIVEKIT_API_KEY=your_livekit_api_key
LIVEKIT_API_SECRET=your_livekit_api_secret
LIVEKIT_AGENT_NAME=assistant-6e3

# EmailJS (Client-side public keys)
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### 3. Run Locally
```bash
npm run dev
```
The Vite dev plugin in `vite.config.js` automatically serves `POST /api/livekit-token` locally using your `.env` variables.

### 4. Build & Lint
```bash
npm run build
npm run lint
```

---

## Deploying to Vercel

1. Push the repository to GitHub.
2. Import the repository in **Vercel**.
3. Add the environment variables (`LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`, `LIVEKIT_AGENT_NAME`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`) under **Project → Settings → Environment Variables**.
4. Deploy — Vercel automatically builds the Vite app and exposes `/api/livekit-token` as a serverless function.

---

## License

This project is open source and available for inspiration and learning.
