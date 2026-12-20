from typing import TypedDict


class AgentState(TypedDict):
    message: str
    history: list[dict[str, str]]
    reply: str