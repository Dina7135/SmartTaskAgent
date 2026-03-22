
import json
import os
from langchain_core.tools import tool

TASKS_FILE = "tasks.json"

def get_tasks_list():
    """קרא את רשימת המשימות מהקובץ"""
    if not os.path.exists(TASKS_FILE):
        return []
    try:
        with open(TASKS_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except (json.JSONDecodeError, FileNotFoundError):
        return []

def save_tasks(tasks):
    """שמור משימות לקובץ"""
    with open(TASKS_FILE, "w", encoding="utf-8") as f:
        json.dump(tasks, f, ensure_ascii=False, indent=2)

@tool
def add_task(task: str) -> str:
    """
    הוספת משימה חדשה לרשימה.
    Input: תיאור ברור של המשימה (string)
    """
    if not task or not task.strip():
        return "❌ לא ניתן להוסיף משימה ריקה. בבקשה תספק תיאור משימה."
    
    tasks = get_tasks_list()
    task_entry = {
        "task": task.strip(),
        "completed": False,
        "subtasks": []
    }
    tasks.append(task_entry)
    save_tasks(tasks)
    return f"✅ המשימה '{task.strip()}' נוספה בהצלחה לרשימתך!"

@tool
def add_multiple_tasks(tasks_list: str) -> str:
    """
    הוספת מספר משימות בו-זמנית (כל משימה בשורה נפרדת).
    זה שימושי לפרוקטים מורכבים שנחלקו לתתי-משימות.
    """
    if not tasks_list or not tasks_list.strip():
        return "❌ לא ניתן להוסיף משימות ריקות."
    
    task_lines = [t.strip() for t in tasks_list.split('\n') if t.strip()]
    if not task_lines:
        return "❌ לא הצלחתי לפרסר את המשימות."
    
    tasks = get_tasks_list()
    added_tasks = []
    
    for task in task_lines:
        task_entry = {
            "task": task,
            "completed": False,
            "subtasks": []
        }
        tasks.append(task_entry)
        added_tasks.append(task)
    
    save_tasks(tasks)
    
    result = f"✅ הצלחתי להוסיף {len(added_tasks)} משימות:\n"
    for i, t in enumerate(added_tasks, 1):
        result += f"{i}. {t}\n"
    
    return result

@tool
def get_tasks() -> str:
    """הצגת כל המשימות הנוכחיות"""
    tasks = get_tasks_list()
    if not tasks:
        return "📭 רשימת המשימות שלך ריקה כרגע.\nהוא תרצה להוסיף משימות חדשות?"
    
    formatted_tasks = ""
    for i, t in enumerate(tasks, 1):
        status = "✓" if t.get("completed", False) else "◯"
        formatted_tasks += f"{i}. [{status}] {t['task']}\n"
    
    return f"📋 הנה המשימות שלך:\n\n{formatted_tasks}"

@tool
def delete_task(task_name: str) -> str:
    """מחיקת משימה לפי שמה המדויק"""
    if not task_name or not task_name.strip():
        return "❌ לא ניתן למחוק משימה ריקה."
    
    tasks = get_tasks_list()
    new_tasks = [t for t in tasks if t['task'] != task_name.strip()]
    
    if len(tasks) == len(new_tasks):
        return f"❌ לא נמצאה משימה בשם '{task_name.strip()}'.\nהנסה להעתיק את השם המדויק מרשימת המשימות."
    
    save_tasks(new_tasks)
    return f"✅ המשימה '{task_name.strip()}' נמחקה בהצלחה."
