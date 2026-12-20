from langgraph.graph import StateGraph, START, END

from app.agents.state import AgentState
from app.agents.nodes import gemini_agent


builder = StateGraph(AgentState)

builder.add_node("gemini_agent", gemini_agent)

builder.add_edge(START, "gemini_agent")
builder.add_edge("gemini_agent", END)

agent_graph = builder.compile()


async def run_agent(
    message: str,
    history: list[dict[str, str]] | None = None,
) -> str:
    result = await agent_graph.ainvoke({
        "message": message,
        "history": history or [],
        "reply": "",
    })

    return result["reply"]

