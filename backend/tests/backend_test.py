"""Backend tests for KiraFix Innovation Labs API."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://kirafix-innovation.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Health / root
def test_root(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    assert "message" in r.json()


# Leads endpoint
class TestLeads:
    def test_create_lead_valid(self, client):
        payload = {
            "name": "TEST_John Doe",
            "email": "test_john@example.com",
            "company": "TEST Corp",
            "phone": "+911234567890",
            "role": "CTO",
            "message": "Interested in KiraFix Framework.",
        }
        r = client.post(f"{API}/leads", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str)
        assert "created_at" in data
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["message"] == payload["message"]

        # verify persistence via GET /leads
        r2 = client.get(f"{API}/leads")
        assert r2.status_code == 200
        ids = [l["id"] for l in r2.json()]
        assert data["id"] in ids

    def test_create_lead_minimum(self, client):
        payload = {"name": "TEST_Min", "email": "min@example.com", "message": "hi"}
        r = client.post(f"{API}/leads", json=payload)
        assert r.status_code == 200
        assert r.json()["email"] == payload["email"]

    def test_create_lead_invalid_email(self, client):
        payload = {"name": "TEST_Bad", "email": "not-an-email", "message": "hi"}
        r = client.post(f"{API}/leads", json=payload)
        assert r.status_code == 422

    def test_create_lead_missing_name(self, client):
        r = client.post(f"{API}/leads", json={"email": "a@b.com", "message": "hi"})
        assert r.status_code == 422

    def test_create_lead_missing_message(self, client):
        r = client.post(f"{API}/leads", json={"name": "X", "email": "a@b.com"})
        assert r.status_code == 422

    def test_create_lead_empty_message(self, client):
        r = client.post(f"{API}/leads", json={"name": "X", "email": "a@b.com", "message": ""})
        assert r.status_code == 422

    def test_list_leads(self, client):
        r = client.get(f"{API}/leads")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        if data:
            assert "_id" not in data[0]
            assert "id" in data[0]
