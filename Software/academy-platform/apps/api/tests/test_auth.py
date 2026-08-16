import pytest


@pytest.mark.asyncio
async def test_student_signup_login_and_protected_profile(client):
    signup = await client.post("/api/v1/auth/signup", json={"email": "cadet@example.com", "password": "Correct-Horse-1"})
    assert signup.status_code == 201
    assert signup.json()["role"] == "student"
    login = await client.post("/api/v1/auth/login", json={"email": "cadet@example.com", "password": "Correct-Horse-1"})
    assert login.status_code == 200
    profile = await client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {login.json()['access_token']}"})
    assert profile.status_code == 200
    assert profile.json()["email"] == "cadet@example.com"


@pytest.mark.asyncio
async def test_student_cannot_access_admin_route(client):
    await client.post("/api/v1/auth/signup", json={"email": "cadet@example.com", "password": "Correct-Horse-1"})
    login = await client.post("/api/v1/auth/login", json={"email": "cadet@example.com", "password": "Correct-Horse-1"})
    forbidden = await client.get("/api/v1/auth/admin-check", headers={"Authorization": f"Bearer {login.json()['access_token']}"})
    assert forbidden.status_code == 403


@pytest.mark.asyncio
async def test_staff_signup_is_invitation_only(client):
    response = await client.post("/api/v1/auth/signup", json={"email": "teacher@example.com", "password": "Correct-Horse-1", "role": "teacher"})
    assert response.status_code == 403
