# ✨ Petratos AI

> **One assistant. Many ways to think.**  
> A personal AI workspace for intelligent conversations, file and image analysis, persistent chat history, long-term memory, and custom AI personas.

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111827" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/TanStack-Start-FF4154?style=for-the-badge" alt="TanStack Start">
  <img src="https://img.shields.io/badge/Supabase-Backend-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase">
  <img src="https://img.shields.io/badge/AI-Streaming-8B5CF6?style=for-the-badge" alt="AI streaming">
</p>

## 🌟 Overview

**Petratos AI** is a full-stack AI assistant application designed to make everyday problem-solving, learning, writing, and development workflows more useful and personal.

Users can have streaming AI conversations, attach supported files and images for analysis, organise conversations into saved threads, and create specialised personas with their own instructions. A long-term memory layer can provide additional context to the assistant across conversations.

The application combines a React-based interface with server-side AI requests and Supabase-backed authentication and data persistence.

## ✨ Features

### 💬 AI Chat
- Real-time, streamed AI responses.
- Markdown rendering, including GitHub-flavoured Markdown.
- Stop generation and regenerate the latest response.
- Suggested prompts to help start a conversation.
- File and image attachments in chat.
- Conversation messages saved to persistent history.

### 🧠 Long-Term Memory
- Store personal context and preferences as memories.
- Retrieve saved memories for use as additional AI context.
- Manage saved memory entries from the application.

### 🎭 Custom AI Personas
- Create specialised assistants with custom names, descriptions, icons, and system instructions.
- Choose a persona for a conversation.
- Tailor the assistant's behaviour for different tasks and workflows.

### 🗂️ Conversation Management
- Create and maintain multiple chat threads.
- Search conversations by title.
- Rename, pin, and delete threads.
- Keep pinned and recent conversations organised.

### 🔐 Authentication
- Email and password sign-up and sign-in.
- Google sign-in integration.
- Authenticated access to chat and user-specific application data.

### ⚙️ Settings & Experience
- Dedicated settings area.
- Responsive interface with a clean, minimal visual design.
- Loading, streaming, and error states with retry support.

## 🧰 Tech Stack

| Technology | Role |
|---|---|
| React 19 | Component-based user interface |
| TypeScript | Type-safe application development |
| TanStack Start | Full-stack application framework and server routes |
| TanStack Router | File-based routing |
| TanStack Query | Server-state and data fetching |
| Vite | Development server and build tooling |
| Tailwind CSS 4 | Styling |
| shadcn/ui and Radix UI | Reusable accessible UI components |
| Supabase | Authentication, database and persistence |
| Vercel AI SDK | Chat interface and streaming AI responses |
| Lovable AI Gateway | AI model gateway |
| Zod | Input validation |
| React Markdown | Rendering assistant responses |
| Lucide React | Icons |

## 🏗️ Application Architecture

At a high level, Petratos AI follows this request flow:

1. A user signs in through Supabase authentication.
2. The React client sends chat requests to the server-side chat endpoint.
3. The server validates the user's access token and verifies ownership of the conversation thread.
4. The server loads the selected persona and available memory context.
5. The AI SDK sends the conversation to the configured model through the AI gateway.
6. The assistant response streams back to the interface.
7. User and assistant messages, along with thread metadata, are persisted in Supabase.

This keeps AI gateway credentials on the server rather than exposing them in browser code.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed or configured:

- Node.js (a current LTS release is recommended)
- npm or Bun
- A Supabase project
- A Lovable AI Gateway API key

### 1. Clone the repository

```bash
git clone https://github.com/debxarjun/Petratos-AI.git
cd Petratos-AI
```

### 2. Install dependencies

Using npm:

```bash
npm install
```

Or using Bun:

```bash
bun install
```

### 3. Configure environment variables

Create a local `.env` file in the project root. Add the required values from your own Supabase project and AI gateway account:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key

SUPABASE_URL=your_supabase_project_url
SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key

LOVABLE_API_KEY=your_lovable_ai_gateway_key
```

**Important:**
- Replace the placeholders with your own credentials.
- Never commit real API keys, access tokens, or private credentials.
- Keep `LOVABLE_API_KEY` server-side; do not add a `VITE_` prefix to it.
- Configure the required authentication providers and redirect URLs in your Supabase/Lovable setup.

### 4. Set up the database

Apply the SQL migrations in the `supabase/migrations/` directory to your Supabase project. These migrations define the database structures used by the application.

Make sure your Supabase authentication and database access policies are configured before testing authenticated features.

### 5. Start the development server

Using npm:

```bash
npm run dev
```

Or using Bun:

```bash
bun run dev
```

Open the local URL printed in your terminal (typically `http://localhost:3000`).

### 6. Create an account and start chatting

Register or sign in, open the chat workspace, and start a conversation. You can create threads, attach supported files, save memories, and configure custom personas.

## 📁 Project Structure

```text
Petratos-AI/
├── src/
│   ├── components/
│   │   ├── chat/             # Chat window and conversation sidebar
│   │   └── ui/               # Reusable interface components
│   ├── integrations/
│   │   ├── lovable/          # Google OAuth integration
│   │   └── supabase/         # Supabase client, auth and database types
│   ├── lib/
│   │   ├── ai-gateway.server.ts
│   │   ├── memories.functions.ts
│   │   ├── personas.functions.ts
│   │   └── threads.functions.ts
│   ├── routes/
│   │   ├── _authenticated/   # Protected chat and settings pages
│   │   ├── api/              # Server API routes, including AI chat
│   │   ├── auth.tsx          # Sign-in and registration
│   │   └── index.tsx         # Landing page
│   ├── router.tsx
│   ├── server.ts
│   └── styles.css
├── supabase/
│   └── migrations/           # Database schema migrations
├── package.json
├── vite.config.ts
└── README.md
```

## 🧑‍💻 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run build:dev` | Create a development-mode build |
| `npm run preview` | Preview the production build |
| `npm run start` | Start the built server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format files with Prettier |

## 🔒 Security Notes

- AI gateway credentials must remain server-side.
- Authenticated server functions validate the user's session.
- The chat endpoint checks that the requested thread belongs to the authenticated user.
- Use the supplied Supabase migrations and configure appropriate Row Level Security policies for production.
- Do not share your local `.env` file or commit private credentials.

## 🔭 Future Enhancements

Potential directions for extending Petratos AI include:

- More model choices and per-conversation model settings.
- Expanded document retrieval and knowledge-base workflows.
- Voice input and spoken responses.
- More advanced memory controls and automatic memory organisation.
- Exportable conversations and shareable workspaces.
- Collaborative workspaces and team-oriented persona libraries.

## 👨‍💻 Developer

**Debarjun Chatterjee** · [@debxarjun](https://github.com/debxarjun)

- GitHub: https://github.com/debxarjun
- Project repository: https://github.com/debxarjun/Petratos-AI

---

<p align="center">
  <b>Built to make AI more personal, capable, and useful. ✨</b>
</p>
