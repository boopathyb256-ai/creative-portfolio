"""
Backend tests for Boopathy M. portfolio - Contact submission feature.
Covers: POST /api/contact (create), GET /api/contact (list), validation errors,
persistence verification, and root health endpoint.
"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL').rstrip('/')


@pytest.fixture
def api_client():
    session = requests.Session()
    session.headers.update({"Content-Type": "application/json"})
    return session


class TestHealth:
    def test_root_api(self, api_client):
        resp = api_client.get(f"{BASE_URL}/api/")
        assert resp.status_code == 200
        data = resp.json()
        assert "message" in data


class TestContactSubmission:
    def test_create_contact_and_verify_persistence(self, api_client):
        unique_email = f"TEST_{uuid.uuid4().hex[:8]}@example.com"
        payload = {
            "name": "TEST_John Doe",
            "email": unique_email,
            "subject": "Project Inquiry",
            "message": "TEST_Hello, I would like to discuss a branding project.",
        }
        create_resp = api_client.post(f"{BASE_URL}/api/contact", json=payload)
        assert create_resp.status_code == 200, create_resp.text

        created = create_resp.json()
        assert created["name"] == payload["name"]
        assert created["email"] == payload["email"]
        assert created["subject"] == payload["subject"]
        assert created["message"] == payload["message"]
        assert "id" in created and isinstance(created["id"], str)
        assert "created_at" in created

        # Verify persistence via GET list
        list_resp = api_client.get(f"{BASE_URL}/api/contact")
        assert list_resp.status_code == 200
        submissions = list_resp.json()
        assert isinstance(submissions, list)
        matched = [s for s in submissions if s["email"] == unique_email]
        assert len(matched) == 1
        assert matched[0]["name"] == payload["name"]
        assert matched[0]["message"] == payload["message"]

    def test_create_contact_without_subject_defaults_empty(self, api_client):
        unique_email = f"TEST_{uuid.uuid4().hex[:8]}@example.com"
        payload = {
            "name": "TEST_No Subject",
            "email": unique_email,
            "message": "TEST_Message without subject field.",
        }
        resp = api_client.post(f"{BASE_URL}/api/contact", json=payload)
        assert resp.status_code == 200
        data = resp.json()
        assert data["subject"] == ""

    def test_create_contact_missing_name_returns_422(self, api_client):
        payload = {
            "email": "test@example.com",
            "message": "Missing name field",
        }
        resp = api_client.post(f"{BASE_URL}/api/contact", json=payload)
        assert resp.status_code == 422

    def test_create_contact_missing_email_returns_422(self, api_client):
        payload = {
            "name": "TEST_NoEmail",
            "message": "Missing email field",
        }
        resp = api_client.post(f"{BASE_URL}/api/contact", json=payload)
        assert resp.status_code == 422

    def test_create_contact_missing_message_returns_422(self, api_client):
        payload = {
            "name": "TEST_NoMessage",
            "email": "test@example.com",
        }
        resp = api_client.post(f"{BASE_URL}/api/contact", json=payload)
        assert resp.status_code == 422

    def test_create_contact_empty_name_returns_422(self, api_client):
        payload = {
            "name": "",
            "email": "test@example.com",
            "message": "Empty name string",
        }
        resp = api_client.post(f"{BASE_URL}/api/contact", json=payload)
        assert resp.status_code == 422

    def test_list_contact_no_object_id_leak(self, api_client):
        resp = api_client.get(f"{BASE_URL}/api/contact")
        assert resp.status_code == 200
        submissions = resp.json()
        if submissions:
            assert "_id" not in submissions[0]
