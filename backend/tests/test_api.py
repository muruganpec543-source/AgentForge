from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_root():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["provider"] == "Gemini"


def test_health():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_chat_requires_authentication():
    response = client.post(
        "/api/chat/",
        json={"message": "Hello AgentForge"},
    )

    assert response.status_code in (401, 403)

