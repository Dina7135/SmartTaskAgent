import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langchain_core.messages import SystemMessage, HumanMessage, ToolMessage
from langgraph.graph import StateGraph, END
from actions import add_task, get_tasks, delete_task, add_multiple_tasks

load_dotenv()

def load_prompt():
    """טעינת הנחיות ה-System מקובץ ה-Markdown"""
    try:
        with open("instructions.md", "r", encoding="utf-8") as f:
            return f.read()
    except FileNotFoundError:
        return "אתה עוזר אישי לניהול משימות. ענה בעברית בצורה חיובית וטבעית."

SYSTEM_PROMPT = load_prompt()

# הגדרת המודל (LLM) - Groq עם טמפרטורה נמוכה לדיוק
llm = ChatGroq(
    model="llama-3.1-8b-instant", 
    temperature=0.1,  # טמפרטורה נמוכה מאוד לדיוק מקסימלי בהבנת הכוונה
    groq_api_key=os.getenv("GROQ_API_KEY")
)

# רשימת הכלים
tools = [add_task, get_tasks, delete_task, add_multiple_tasks]
llm_with_tools = llm.bind_tools(tools)

tools = [add_task, get_tasks, delete_task, add_multiple_tasks]
llm_with_tools = llm.bind_tools(tools)

def agent_node(state):
    """צומת ה-Agent - החליטה מה לעשות"""
    messages = state["messages"]
    response = llm_with_tools.invoke(messages)
    return {"messages": messages + [response]}

def tool_node(state):
    """צומת הכלים - הפעלת הכלים שנבחרו"""
    messages = state["messages"]
    last_message = messages[-1]
    
    new_messages = []
    for tool_call in last_message.tool_calls:
        # בחירת הכלי המתאים
        tool_map = {
            "add_task": add_task,
            "get_tasks": get_tasks,
            "delete_task": delete_task,
            "add_multiple_tasks": add_multiple_tasks
        }
        
        result = tool_map[tool_call["name"]].invoke(tool_call["args"])
        
        # הוסף ToolMessage עם תוצאת הכלי
        new_messages.append(ToolMessage(
            content=str(result), 
            tool_call_id=tool_call["id"]
        ))
    
    return {"messages": messages + new_messages}

# בנייה של גרף ReAct
workflow = StateGraph(dict)
workflow.add_node("agent", agent_node)
workflow.add_node("tool", tool_node)

# הוספת conditionals - אם המודל ביקש כלים, לך ל-tool_node, אחרת סיום
workflow.add_conditional_edges(
    "agent",
    lambda s: "tool" if s["messages"][-1].tool_calls else END
)
workflow.add_edge("tool", END)  # לאחר הפעלת כלי, עצור - אל תחזור ל-Agent!
workflow.set_entry_point("agent")

app = workflow.compile()

def ask_agent(query: str, history=None):
    """
    הפונקציה הראשית - שולחת שאלה ל-Agent ומחזירה תשובה
    """
    if history is None:
        history = []
    
    try:
        # בנייה של רשימת ההודעות עם System Prompt בהתחלה
        messages = [SystemMessage(content=SYSTEM_PROMPT)]
        messages.extend(history)
        messages.append(HumanMessage(content=query))
        
        # הרצת ה-Agent
        result = app.invoke({"messages": messages})
        
        # קבל את כל ההודעות
        all_messages = result["messages"]
        
        # חפש את ה-ToolMessage (תוצאת הכלי) ואם קיים, חזור אותו
        for msg in reversed(all_messages):
            if isinstance(msg, ToolMessage):
                return msg.content
        
        # אם אין ToolMessage, חזור את ההודעה האחרונה (בדרך כלל תשובה)
        final_message = all_messages[-1]
        return final_message.content
        
    except Exception as e:
        return f"❌ אירעה שגיאה בתקשורת עם ה-Agent: {str(e)}"