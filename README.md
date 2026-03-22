# 🤖 SmartTaskAgent

<div align="center">

![SmartTaskAgent Banner](https://img.shields.io/badge/SmartTaskAgent-AI%20Task%20Manager-00D4FF?style=for-the-badge&logo=robot&logoColor=white)

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat-square&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![LangGraph](https://img.shields.io/badge/LangGraph-ReAct-FF6B6B?style=flat-square&logo=langchain&logoColor=white)](https://langchain-ai.github.io/langgraph)
[![Groq](https://img.shields.io/badge/Groq-LLaMA%203.1-F55036?style=flat-square&logo=groq&logoColor=white)](https://groq.com)
[![MUI](https://img.shields.io/badge/MUI-v7-007FFF?style=flat-square&logo=mui&logoColor=white)](https://mui.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**An intelligent, AI-powered task manager you control with plain natural language.**  
*Just tell it what you need — no buttons, no forms, just chat.*

[Features](#-features) • [Architecture](#-architecture) • [Getting Started](#-getting-started) • [API Reference](#-api-reference) • [Tech Stack](#-tech-stack)

</div>

---

## ✨ Features

- 🗣️ **Natural Language Interface** — Add, view, and delete tasks by simply chatting in Hebrew or English
- 🧠 **AI Agent (ReAct Pattern)** — Powered by LangGraph with a ReAct graph that reasons before acting
- ⚡ **Blazing Fast Inference** — Uses Groq's LLaMA 3.1-8B-Instant for near-instant responses
- 💾 **Persistent JSON Storage** — All tasks are saved to a local `tasks.json` file
- 🌐 **Full-Stack SPA** — Decoupled React frontend + FastAPI backend
- 🎨 **Stunning Animated UI** — Dark glassmorphism design with glowing orb animations, shimmer effects, and smooth transitions
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop
- 🔧 **Tool-Augmented LLM** — Agent uses structured tools to interact with your task list reliably

---

## 🏗️ Architecture

```
SmartTaskAgent/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── App.jsx          # Main UI component (chat interface, animations)
│   │   └── main.jsx         # App entry point
│   ├── package.json
│   └── vite.config.js
│
└── server/                  # Python FastAPI backend
    ├── main.py              # FastAPI app + CORS + /chat endpoint
    ├── agent.py             # ReAct agent (LangGraph workflow)
    ├── agent_new.py         # Alternative agent (tool → agent loop)
    ├── actions.py           # LangChain tools (add/get/delete tasks)
    ├── instructions.md      # System prompt loaded at runtime
    └── tasks.json           # Persistent task storage
```

### 🔄 Data Flow

```
User types message
       │
       ▼
  React Frontend (App.jsx)
       │  POST /chat  { message }
       ▼
  FastAPI Server (main.py)
       │
       ▼
  LangGraph ReAct Agent (agent.py)
       │  Reason → Select Tool → Execute
       ▼
  LangChain Tools (actions.py)
       │  add_task / get_tasks / delete_task / add_multiple_tasks
       ▼
  tasks.json (local storage)
       │
       ▼
  Response bubbles back to chat UI
```

---

## 🛠️ Tech Stack

### Backend
| Technology | Version | Role |
|---|---|---|
| **Python** | 3.10+ | Runtime |
| **FastAPI** | latest | REST API server |
| **LangGraph** | latest | ReAct agent graph |
| **LangChain** | latest | LLM tools & orchestration |
| **LangChain-Groq** | latest | Groq LLM integration |
| **Groq API** | — | LLaMA 3.1-8B-Instant inference |
| **Pydantic** | v2 | Request/response validation |
| **python-dotenv** | latest | Environment variable management |
| **Uvicorn** | latest | ASGI server |

### Frontend
| Technology | Version | Role |
|---|---|---|
| **React** | 19 | UI framework |
| **Vite** | 6 | Build tool & dev server |
| **MUI (Material UI)** | v7 | Component library |
| **Emotion** | latest | CSS-in-JS styling |
| **Axios** | latest | HTTP client |
| **Lucide React** | latest | Icon set |

---

## 🚀 Getting Started

### Prerequisites

- Python 3.10 or higher
- Node.js 18 or higher
- A free [Groq API key](https://console.groq.com)

### 1. Clone the repository

```bash
git clone https://github.com/Dina7135/SmartTaskAgent.git
cd SmartTaskAgent
```

### 2. Backend Setup

```bash
# Navigate to the server directory
cd server

# Create and activate a virtual environment
python -m venv venv
venv\Scripts\activate       # Windows
# source venv/bin/activate  # macOS / Linux

# Install dependencies
pip install fastapi uvicorn langchain langchain-groq langgraph python-dotenv

# Create your environment file
echo GROQ_API_KEY=your_groq_api_key_here > .env
```

### 3. Frontend Setup

```bash
# Navigate to the client directory
cd ../client

# Install dependencies
npm install
```

### 4. Run the Application

Open **two terminals**:

**Terminal 1 — Start the backend server:**
```bash
cd server
uvicorn main:app --reload
```
The API will be live at `http://127.0.0.1:8000`

**Terminal 2 — Start the frontend dev server:**
```bash
cd client
npm run dev
```
The app will open at `http://localhost:5173`

---

## 💬 Usage Examples

Once the app is running, open your browser and start chatting:

| What you type | What happens |
|---|---|
| `"I need to buy groceries"` | Adds task: *buy groceries* |
| `"Remind me to call the doctor"` | Adds task: *call the doctor* |
| `"What do I have to do today?"` | Displays your full task list |
| `"I finished buying groceries"` | Deletes: *buy groceries* |
| `"Add: study math, study physics, write report"` | Adds 3 tasks at once |

---

## 📡 API Reference

### `GET /`
Health check endpoint.

**Response:**
```json
{ "message": "השרת פועל ומוכן לקבל משימות!" }
```

### `POST /chat`
Send a natural language message to the AI agent.

**Request body:**
```json
{
  "message": "Add a task to prepare for the meeting"
}
```

**Response:**
```json
{
  "response": "✅ The task 'prepare for the meeting' has been added to your list!"
}
```

---

## 🧠 Agent Design

The agent is built with a **ReAct (Reasoning + Acting)** pattern using LangGraph's `StateGraph`:

```
        ┌──────────────────┐
 START  │   agent_node     │  ← LLM reasons about the intent
  ──►   │  (LLaMA 3.1)     │
        └────────┬─────────┘
                 │ Has tool calls?
          Yes ◄──┴──► No
           │               │
           ▼               ▼
  ┌─────────────────┐    END
  │   tool_node     │  ← Executes the chosen tool
  │ (actions.py)    │
  └────────┬────────┘
           │
           ▼
  (agent.py → END, agent_new.py → back to agent)
```

### Available Tools

| Tool | Description |
|---|---|
| `add_task(task)` | Adds a single task to the list |
| `add_multiple_tasks(tasks_list)` | Adds multiple tasks (newline-separated) |
| `get_tasks()` | Returns all current tasks with status |
| `delete_task(task_name)` | Deletes a task by exact name |

### Task Data Model (`tasks.json`)

```json
[
  {
    "task": "Buy groceries",
    "completed": false,
    "subtasks": []
  }
]
```

---

## 🎨 UI Highlights

- **Dark glassmorphism** background with deep navy/midnight blue gradient
- **Animated glowing orbs** orbiting on left and right sides
- **Shimmer effect** on the header card
- **Floating animation** on the logo icon
- **Slide-in animations** for chat bubbles
- **Full RTL support** (`dir="rtl"`) for Hebrew text
- **Responsive layout** adapting to `xs`, `sm`, `md` breakpoints

---

## 🔒 Security Notes

> ⚠️ The current CORS configuration uses `allow_origins=["*"]` which is suitable for development only.

For production, restrict the allowed origins:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-frontend-domain.com"],
    allow_methods=["POST", "GET"],
    allow_headers=["Content-Type"],
)
```

---

## 🗺️ Roadmap

- [ ] Task completion toggle (mark tasks as done)
- [ ] Task editing / updating via natural language
- [ ] Due dates and reminders
- [ ] Multi-user support with authentication
- [ ] Database backend (PostgreSQL / SQLite)
- [ ] Deploy to cloud (Vercel + Railway)
- [ ] Voice input support
- [ ] Conversation history per session

---

## 🤝 Contributing

Contributions are welcome! Please feel free to open an issue or submit a pull request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made with ❤️ using React, FastAPI, LangGraph & Groq

⭐ If you found this useful, please star the repository!

</div>
