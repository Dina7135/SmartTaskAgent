from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from agent import ask_agent

app = FastAPI(title="Smart Task Agent API")

# הגדרת CORS - חשוב מאוד כדי שה-Frontend יוכל לתקשר עם השרת
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # בשלב הפיתוח מאפשרים לכולם, בייצור נצמצם זאת
    allow_methods=["*"],
    allow_headers=["*"],
)

# הגדרת מבנה ההודעה שמגיעה מהמשתמש
class ChatRequest(BaseModel):
    message: str

@app.get("/")
def read_root():
    return {"message": "השרת פועל ומוכן לקבל משימות!"}

@app.post("/chat")
def chat(request: ChatRequest):
    try:
        # שליחת ההודעה ל-Agent שיצרנו
        response = ask_agent(request.message)
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))