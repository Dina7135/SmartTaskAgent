# 🤖 SmartTaskAgent

<div align="center" dir="rtl">

![SmartTaskAgent Banner](https://img.shields.io/badge/SmartTaskAgent-מנהל%20משימות%20AI-00D4FF?style=for-the-badge&logo=robot&logoColor=white)

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat-square&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![LangGraph](https://img.shields.io/badge/LangGraph-ReAct-FF6B6B?style=flat-square&logo=langchain&logoColor=white)](https://langchain-ai.github.io/langgraph)
[![Groq](https://img.shields.io/badge/Groq-LLaMA%203.1-F55036?style=flat-square&logo=groq&logoColor=white)](https://groq.com)
[![MUI](https://img.shields.io/badge/MUI-v7-007FFF?style=flat-square&logo=mui&logoColor=white)](https://mui.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**מנהל משימות חכם המונע בבינה מלאכותית — שלוט בו בשפה טבעית לחלוטין.**  
*פשוט תגיד מה אתה צריך — בלי כפתורים, בלי טפסים, רק שיחה.*

[תכונות](#-תכונות) • [ארכיטקטורה](#-ארכיטקטורה) • [התחלה מהירה](#-התחלה-מהירה) • [תיעוד API](#-תיעוד-api) • [טכנולוגיות](#-טכנולוגיות)

</div>

---

<div dir="rtl">

## ✨ תכונות

- 🗣️ **ממשק שפה טבעית** — הוסף, צפה ומחק משימות בשיחה רגילה בעברית או אנגלית
- 🧠 **AI Agent בדפוס ReAct** — מופעל על ידי LangGraph עם גרף חשיבה-פעולה חכם
- ⚡ **מהירות הסקה ברקת** — Groq LLaMA 3.1-8B-Instant מחזיר תשובות תוך שניות
- 💾 **שמירה מתמשכת** — כל המשימות נשמרות בקובץ `tasks.json` מקומי
- 🌐 **Full-Stack SPA** — צד לקוח React + צד שרת FastAPI מנותקים לחלוטין
- 🎨 **ממשק מרהיב ומונפש** — עיצוב glassmorphism כהה עם כדורי זוהר מסתובבים, אפקט shimmer ומעברים חלקים
- 📱 **רספונסיבי לחלוטין** — מותאם למובייל, טאבלט ומחשב שולחני
- 🔧 **LLM עם כלים** — ה-Agent משתמש בכלים מובנים לניהול משימות מדויק

---

## 🏗️ ארכיטקטורה

```
SmartTaskAgent/
├── client/                  # צד לקוח — React + Vite
│   ├── src/
│   │   ├── App.jsx          # קומפוננטת UI ראשית (ממשק צ'אט, אנימציות)
│   │   └── main.jsx         # נקודת כניסה לאפליקציה
│   ├── package.json
│   └── vite.config.js
│
└── server/                  # צד שרת — Python + FastAPI
    ├── main.py              # אפליקציית FastAPI + CORS + endpoint /chat
    ├── agent.py             # ReAct Agent (LangGraph) — tool → END
    ├── agent_new.py         # Agent חלופי — tool → חזרה ל-agent
    ├── actions.py           # כלי LangChain (הוסף/הצג/מחק משימות)
    ├── instructions.md      # System Prompt הנטען בזמן ריצה
    └── tasks.json           # אחסון משימות מתמשך
```

### 🔄 זרימת הנתונים

```
המשתמש מקליד הודעה
         │
         ▼
   React Frontend (App.jsx)
         │  POST /chat  { message }
         ▼
   FastAPI Server (main.py)
         │
         ▼
   LangGraph ReAct Agent (agent.py)
         │  חשיבה ← בחירת כלי ← הפעלה
         ▼
   כלי LangChain (actions.py)
         │  add_task / get_tasks / delete_task / add_multiple_tasks
         ▼
   tasks.json (אחסון מקומי)
         │
         ▼
   התגובה מופיעה בממשק הצ'אט
```

---

## 🛠️ טכנולוגיות

### צד שרת (Backend)
| טכנולוגיה | גרסה | תפקיד |
|---|---|---|
| **Python** | 3.10+ | סביבת ריצה |
| **FastAPI** | עדכנית | שרת REST API |
| **LangGraph** | עדכנית | גרף ReAct agent |
| **LangChain** | עדכנית | ניהול כלים ותזמור |
| **LangChain-Groq** | עדכנית | אינטגרציה עם Groq LLM |
| **Groq API** | — | הסקת LLaMA 3.1-8B-Instant |
| **Pydantic** | v2 | ולידציה של בקשות ותגובות |
| **python-dotenv** | עדכנית | ניהול משתני סביבה |
| **Uvicorn** | עדכנית | שרת ASGI |

### צד לקוח (Frontend)
| טכנולוגיה | גרסה | תפקיד |
|---|---|---|
| **React** | 19 | מסגרת UI |
| **Vite** | 6 | כלי build ושרת פיתוח |
| **MUI (Material UI)** | v7 | ספריית קומפוננטות |
| **Emotion** | עדכנית | CSS-in-JS styling |
| **Axios** | עדכנית | HTTP client |
| **Lucide React** | עדכנית | ספריית אייקונים |

---

## 🚀 התחלה מהירה

### דרישות מקדימות

- Python 3.10 ומעלה
- Node.js 18 ומעלה
- [מפתח Groq API](https://console.groq.com) (חינמי)

### 1. שכפול המאגר

```bash
git clone https://github.com/Dina7135/SmartTaskAgent.git
cd SmartTaskAgent
```

### 2. הגדרת צד השרת

```bash
# כניסה לתיקיית השרת
cd server

# יצירת סביבה וירטואלית
python -m venv venv
venv\Scripts\activate       # Windows
# source venv/bin/activate  # macOS / Linux

# התקנת התלויות
pip install fastapi uvicorn langchain langchain-groq langgraph python-dotenv

# יצירת קובץ סביבה
echo GROQ_API_KEY=your_groq_api_key_here > .env
```

### 3. הגדרת צד הלקוח

```bash
# כניסה לתיקיית הלקוח
cd ../client

# התקנת התלויות
npm install
```

### 4. הרצת האפליקציה

פתח **שני טרמינלים**:

**טרמינל 1 — הפעלת שרת ה-Backend:**
```bash
cd server
uvicorn main:app --reload
```
ה-API יהיה פעיל בכתובת `http://127.0.0.1:8000`

**טרמינל 2 — הפעלת שרת הפיתוח של ה-Frontend:**
```bash
cd client
npm run dev
```
האפליקציה תיפתח בכתובת `http://localhost:5173`

---

## 💬 דוגמאות לשימוש

לאחר שהאפליקציה פועלת, פתח את הדפדפן והתחל לשוחח:

| מה שאתה כותב | מה שקורה |
|---|---|
| `"אני צריך לקנות ירקות"` | מוסיף משימה: *קניית ירקות* |
| `"תזכיר לי להתקשר לרופא"` | מוסיף משימה: *להתקשר לרופא* |
| `"מה יש לי לעשות היום?"` | מציג את רשימת המשימות המלאה |
| `"סיימתי לקנות ירקות"` | מוחק: *קניית ירקות* |
| `"הוסף: ללמוד מתמטיקה, לכתוב דו"ח, לתקן באג"` | מוסיף 3 משימות בבת אחת |

---

## 📡 תיעוד API

### `GET /`
Endpoint לבדיקת תקינות השרת.

**תגובה:**
```json
{ "message": "השרת פועל ומוכן לקבל משימות!" }
```

### `POST /chat`
שליחת הודעה בשפה טבעית ל-AI Agent.

**גוף הבקשה:**
```json
{
  "message": "הוסף לי משימה להכין את הפרזנטציה"
}
```

**תגובה:**
```json
{
  "response": "✅ המשימה 'להכין את הפרזנטציה' נוספה בהצלחה לרשימתך!"
}
```

---

## 🧠 עיצוב ה-Agent

ה-Agent בנוי בדפוס **ReAct (Reasoning + Acting)** באמצעות `StateGraph` של LangGraph:

```
        ┌──────────────────┐
 START  │   agent_node     │  ← ה-LLM חושב על הכוונה
  ──►   │  (LLaMA 3.1)     │
        └────────┬─────────┘
                 │ יש קריאות כלי?
          כן ◄───┴───► לא
           │                │
           ▼                ▼
  ┌─────────────────┐     END
  │   tool_node     │  ← מפעיל את הכלי הנבחר
  │  (actions.py)   │
  └────────┬────────┘
           │
           ▼
  (agent.py ← END │ agent_new.py ← חזרה ל-agent)
```

### כלים זמינים

| כלי | תיאור |
|---|---|
| `add_task(task)` | מוסיף משימה בודדת לרשימה |
| `add_multiple_tasks(tasks_list)` | מוסיף מספר משימות (מופרדות בשורה חדשה) |
| `get_tasks()` | מחזיר את כל המשימות הנוכחיות עם סטטוס |
| `delete_task(task_name)` | מוחק משימה לפי שמה המדויק |

### מבנה נתוני המשימות (`tasks.json`)

```json
[
  {
    "task": "לקנות ירקות",
    "completed": false,
    "subtasks": []
  }
]
```

---

## 🎨 הדגשי ממשק המשתמש

- **רקע glassmorphism כהה** עם גרדיאנט navy/midnight כהה
- **כדורי זוהר מונפשים** המקיפים משני הצדדים
- **אפקט shimmer** על כרטיס הכותרת
- **אנימציית צף** על אייקון הלוגו
- **אנימציות slide-in** לבועות הצ'אט
- **תמיכה מלאה ב-RTL** (`dir="rtl"`) לטקסט עברי
- **פריסה רספונסיבית** המסתגלת לנקודות שבירה `xs`, `sm`, `md`

---

## 🔒 הערות אבטחה

> ⚠️ הגדרת CORS הנוכחית משתמשת ב-`allow_origins=["*"]` — זה מתאים **לפיתוח בלבד**.

לסביבת ייצור, יש להגביל את ה-origins המורשים:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-frontend-domain.com"],
    allow_methods=["POST", "GET"],
    allow_headers=["Content-Type"],
)
```

---

## 🗺️ מפת דרכים

- [ ] מיתוג משימות כ"הושלמו"
- [ ] עריכה ועדכון משימות בשפה טבעית
- [ ] תאריכי יעד ותזכורות
- [ ] תמיכה במספר משתמשים עם אימות
- [ ] גיבוי למסד נתונים (PostgreSQL / SQLite)
- [ ] פריסה לענן (Vercel + Railway)
- [ ] קלט קולי
- [ ] היסטוריית שיחה לפי session

---

## 🤝 תרומה לפרויקט

תרומות מתקבלות בברכה! אל תהסס לפתוח issue או לשלוח pull request.

1. בצע Fork למאגר
2. צור branch לתכונה שלך (`git checkout -b feature/amazing-feature`)
3. בצע Commit לשינויים שלך (`git commit -m 'Add amazing feature'`)
4. דחוף ל-branch (`git push origin feature/amazing-feature`)
5. פתח Pull Request

---

## 📄 רישיון

פרויקט זה מורשה תחת רישיון MIT. ראה את קובץ [LICENSE](LICENSE) לפרטים.

---

<div align="center">

נוצר עם ❤️ באמצעות React, FastAPI, LangGraph ו-Groq

⭐ אם מצאת את זה שימושי — תן כוכב!

</div>

</div>
