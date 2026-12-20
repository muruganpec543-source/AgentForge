from google import genai
from google.genai import types

from app.core.config import settings
from app.agents.state import AgentState


client = genai.Client(api_key=settings.gemini_api_key)


SYSTEM_INSTRUCTION = """
You are AgentForge, an expert AI software development assistant.

Your responsibilities:
- Help users design and build software applications.
- Explain code clearly.
- Recommend secure and maintainable solutions.
- Help debug Python, TypeScript, JavaScript, React and Next.js.
- Be honest about limitations.
- Never claim that code was executed or tested unless it actually was.

When generating code:
- Use clear file names.
- Include complete code when requested.
- Prefer practical, maintainable solutions.
- Explain important setup steps.
"""


async def gemini_agent(state: AgentState) -> dict:
    history = state.get("history", [])

    conversation = []

    for item in history[-10:]:
        role = item.get("role", "user")
        content = item.get("content", "")

        if role in ("user", "assistant") and content:
            conversation.append(f"{role.upper()}: {content}")

    conversation.append(f"USER: {state['message']}")

    prompt = "\n\n".join(conversation)

    response = await client.aio.models.generate_content(
        model=settings.gemini_model,
        contents=prompt,
        config=types.GenerateContentConfig(
            system_instruction=SYSTEM_INSTRUCTION,
            temperature=0.3,
            max_output_tokens=8192,
        ),
    )

    answer = response.text

    if not answer:
        raise RuntimeError("Gemini returned an empty response.")

    return {"reply": answer.strip()}

