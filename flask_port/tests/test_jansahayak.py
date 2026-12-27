import pytest
from app import create_app


@pytest.fixture()
def client():
    app = create_app(
        {
            "TESTING": True,
            "DATABASE_PATH": ":memory:",
            "ADMIN_PASSWORD": "TestFlaskPassword123",
        }
    )
    repo = app.extensions["repo"]
    repo.create_scheme(
        {
            "slug": "pm-kisan",
            "name_en": "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
            "name_kn": "ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ",
            "description_en": "Direct income support for landholding farmer families.",
            "description_kn": "ರೈತ ಕುಟುಂಬಗಳಿಗೆ ನೇರ ಆರ್ಥಿಕ ನೆರವು.",
            "government_level": "Central",
            "department_en": "Ministry of Agriculture",
            "category": "Agriculture",
            "eligibility_summary_en": "Landholding farmer families.",
            "min_age": 18,
            "eligible_states": ["All India", "Karnataka"],
            "benefits_en": "₹6,000 per year in three installments.",
            "official_application_url": "https://pmkisan.gov.in/",
            "official_source_url": "https://pmkisan.gov.in/",
            "last_verified_date": "2026-01-15",
            "verification_status": "verified",
            "keywords": "farmer kisan agriculture ರೈತ",
        }
    )
    return app.test_client()


def test_list_and_filter_schemes(client):
    res = client.get("/api/schemes?category=Agriculture")
    assert res.status_code == 200
    data = res.get_json()
    assert len(data["schemes"]) == 1
    assert data["schemes"][0]["slug"] == "pm-kisan"


def test_bilingual_assistant_retrieval(client):
    res = client.post(
        "/api/assistant/query",
        json={"query": "ರೈತರಿಗೆ ಯಾವ ಯೋಜನೆ ಇದೆ?", "language": "kn"},
    )
    assert res.status_code == 200
    data = res.get_json()
    assert data["language"] == "kn"
    assert len(data["matched_schemes"]) == 1


def test_admin_auth_and_csv_scope_validation(client):
    unauth = client.post("/api/admin/import-csv", json={"csv_text": "name_en\nx"})
    assert unauth.status_code == 401

    login = client.post("/api/admin/login", json={"password": "TestFlaskPassword123"})
    assert login.status_code == 200

    csv_text = (
        "slug,name_en,description_en,government_level,department_en,category,"
        "eligibility_summary_en,benefits_en,official_application_url,official_source_url,last_verified_date\n"
        "bad-state,Other State Scheme,Invalid state.,Tamil Nadu,Dept,Social Welfare,All,None,https://tn.gov.in/,https://tn.gov.in/,2026-01-15\n"
    )
    res = client.post("/api/admin/import-csv", json={"csv_text": csv_text})
    assert res.status_code == 200
    summary = res.get_json()
    assert summary["imported_count"] == 0
    assert summary["skipped_count"] == 1
