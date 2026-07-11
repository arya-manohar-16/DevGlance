<div align="center">

# 🖥️ DevGlance
[![Live Demo](https://img.shields.io/badge/Live%20Demo-dev--glance.vercel.app-000000?logo=vercel&logoColor=white)](https://dev-glance.vercel.app/)

**Connect through code.**

DevGlance is a full-stack collaborative coding platform that lives in the space between solo interview prep and real-time technical interviews. Practice problems alone in a distraction-free editor, or spin up a live room with video, chat, and a synced code editor for pair programming, mock interviews, or teaching.

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Stream](https://img.shields.io/badge/Stream-Video%20%2B%20Chat-005FFF)](https://getstream.io/)
[![Clerk](https://img.shields.io/badge/Clerk-Auth-6C47FF)](https://clerk.com/)
[![License](https://img.shields.io/badge/License-ISC-yellow)](#license)

</div>

---

## What it does

DevGlance has two modes:

**🧩 Practice Hub (solo)**
Pick a problem, write your solution in a Monaco-powered editor across 9 languages, and run it instantly — no environment setup required.

**🤝 Live Sessions (collaborative)**
Create a room, share the link, and both people land in a synced workspace: one editor that updates on both screens as either person types, plus live video and chat, side by side with the problem statement. Built for mock interviews, pair programming, and teaching.

---

## Key features

### Practice Hub
- Curated problem set (currently 5 problems: Two Sum, Reverse String, Valid Palindrome, Maximum Subarray, Container With Most Water) with descriptions, examples, and constraints
- Editor support for **9 languages**: JavaScript, TypeScript, Python, Java, C, C++, C#, Go, Rust
- Instant code execution with real output/error feedback
- Resizable, draggable panel layout (problem / editor / output) you can arrange however you like

### Live Collaborative Sessions
- **Real-time synced editor** — code typed by either participant appears on the other's screen instantly, powered by Stream Chat's custom events
- **Integrated video call** — face-to-face collaboration via the Stream Video SDK, without leaving the tab
- **In-call chat** — a Stream Chat channel scoped to the session, alongside the call
- **Shared code execution** — run code and see the same output on both sides
- **Host controls** — the host selects the problem and difficulty on session creation and can end the session for both participants
- **2-person rooms** — one host, one participant, auto-join on visiting the link

### Platform
- Google/email auth via **Clerk**, with a dashboard showing active sessions (yours and others'), your recent completed sessions, and quick stats
- Every session is persisted (problem, difficulty, host, participant, status, timestamps) so history isn't lost

---

## Architecture

```
┌──────────────────────────┐        ┌───────────────────────────┐
│   Frontend (Vite + React) │        │    Backend (Express)      │
│                            │  REST  │                            │
│  Dashboard · Problems ·    │ ─────► │  /api/sessions             │
│  Solo Editor · Live Session│        │  /api/chat                 │
│                            │        │  /api/inngest              │
└──────────┬────────────────┘        └──────────┬─────────────────┘
           │                                     │
           │ direct SDK calls                    │
           ▼                                     ▼
   ┌──────────────┐                      ┌──────────────┐
   │  Stream       │◄────────────────────┤   MongoDB     │
   │  Video + Chat │   tokens issued by   │   (Mongoose)  │
   └──────────────┘   the backend         └──────────────┘
           ▲
           │ auth
   ┌──────────────┐        ┌──────────────┐
   │    Clerk      │ ─────► │   Inngest     │  (syncs Clerk user
   │  (auth)       │ events │ (event bus)   │   create/delete →
   └──────────────┘        └──────────────┘   Mongo + Stream)
```

Code execution for both the solo editor and live sessions is delegated to a third-party compiler service over a WebSocket connection, so nothing runs on DevGlance's own servers.

---

## Tech stack

| Layer | Tech |
|---|---|
| Frontend framework | React 19 + Vite |
| Editor | [Monaco Editor](https://microsoft.github.io/monaco-editor/) (`@monaco-editor/react`) |
| Styling | Tailwind CSS + [DaisyUI](https://daisyui.com/) |
| Layout | `react-resizable-panels` |
| Routing / data | `react-router`, `@tanstack/react-query`, `axios` |
| Auth | [Clerk](https://clerk.com/) (`@clerk/clerk-react` on the frontend, `@clerk/express` on the backend) |
| Video & chat | [Stream](https://getstream.io/) (`@stream-io/video-react-sdk`, `stream-chat`, `stream-chat-react`) |
| Code execution | Third-party compiler API over WebSocket (`socket.io-client`) |
| Backend | Node.js + Express 5 |
| Database | MongoDB + Mongoose |
| Event orchestration | [Inngest](https://www.inngest.com/) — syncs Clerk user lifecycle events into MongoDB and Stream |
| Deployment | Frontend on Vercel · Backend on Render |

---

## Project structure

```
DevGlance/
├── backend/
│   └── src/
│       ├── controllers/     # chat token issuing, session CRUD
│       ├── models/          # User, Session (Mongoose schemas)
│       ├── routes/          # /api/chat, /api/sessions
│       ├── middleware/      # Clerk-based route protection
│       ├── lib/             # db, env, Stream client, Inngest functions
│       └── server.js
└── frontend/
    └── src/
        ├── pages/           # HomePage, DashboardPage, ProblemsPage,
        │                    # ProblemPage, SessionPage
        ├── components/      # Navbar, session cards, video call UI, etc.
        ├── hooks/           # useSessions, useStreamClient
        ├── lib/             # axios instance, Stream client, code runner
        └── data/            # problem definitions + language config
```

---

## Getting started

### Prerequisites

- Node.js 18+
- A [MongoDB](https://www.mongodb.com/) connection string (Atlas free tier works)
- A [Clerk](https://clerk.com/) application (publishable + secret keys)
- A [Stream](https://getstream.io/) app (API key + secret, for both Video and Chat)
- An [Inngest](https://www.inngest.com/) account (event + signing keys)

### 1. Clone & install

```bash
git clone https://github.com/arya-manohar-16/DevGlance.git
cd DevGlance
npm install --prefix backend
npm install --prefix frontend
```

### 2. Configure environment variables

**`backend/.env`**
```env
PORT=5001
DB_URL=your_mongodb_connection_string
NODE_ENV=development
CLIENT_URL=http://localhost:5173
CLERK_SECRET_KEY=your_clerk_secret_key
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
STREAM_API_KEY=your_stream_api_key
STREAM_API_SECRET=your_stream_api_secret
INNGEST_EVENT_KEY=your_inngest_event_key
INNGEST_SIGNING_KEY=your_inngest_signing_key
```

**`frontend/.env`**
```env
VITE_API_URL=http://localhost:5001/api
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_STREAM_API_KEY=your_stream_api_key
```

### 3. Run it

```bash
# terminal 1 — backend
cd backend
npm run dev

# terminal 2 — frontend
cd frontend
npm run dev
```

Open **http://localhost:5173**.

---

## How live sessions actually sync

There's no custom WebSocket server for editor sync — DevGlance piggybacks on the Stream Chat channel that's already open for the session's in-call chat. Every keystroke change fires a `custom_code_sync` event through that channel (`channel.sendEvent(...)`), and the other participant's client listens for it (`channel.on('custom_code_sync', ...)`) and applies the incoming code. Video runs on a separate Stream Video call tied to the same session ID. This keeps the backend stateless for real-time features — Stream owns the transport, DevGlance just orchestrates who's in which call and channel.

---

## Roadmap

- [ ] Expand the problem library beyond the initial 5
- [ ] Persistent code history per session
- [ ] Session recordings
- [ ] In-editor test case runner (beyond raw stdout comparison)

---

<div align="center">
Built by <a href="https://github.com/arya-manohar-16">Arya Manohar</a>
</div>
