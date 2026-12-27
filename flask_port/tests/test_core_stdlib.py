import sys
import unittest
from pathlib import Path

FLASK_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(FLASK_DIR))

from config import Config
from models.database import SchemeRepository
from services.assistant import answer_citizen_query
from services.csv_importer import import_csv_records
from services.eligibility import evaluate_scheme_eligibility


class FlaskServicesStdlibTest(unittest.TestCase):
    def setUp(self):
        self.repo = SchemeRepository(":memory:", Config.SCHEMA_PATH)
        self.repo.create_scheme(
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
                "benefits_en": "₹6,000 per year.",
                "official_application_url": "https://pmkisan.gov.in/",
                "official_source_url": "https://pmkisan.gov.in/",
                "last_verified_date": "2026-01-15",
                "verification_status": "verified",
                "keywords": "farmer agriculture ರೈತ",
            }
        )

    def test_retrieval_and_kannada_assistant(self):
        schemes = self.repo.list_schemes()
        res = answer_citizen_query(schemes, "ರೈತರಿಗೆ ಯೋಜನೆ", language="kn")
        self.assertEqual(len(res["matched_schemes"]), 1)
        self.assertIn("pmkisan.gov.in", res["spoken_text"])

    def test_eligibility_evaluation(self):
        scheme = self.repo.get_scheme("pm-kisan")
        ev = evaluate_scheme_eligibility(scheme, {"state": "Karnataka", "age": 35})
        self.assertEqual(ev["overall_status"], "potentially_eligible")

    def test_multi_token_search(self):
        found = self.repo.list_schemes(search="kisan nidhi")
        self.assertEqual(len(found), 1)
        self.assertEqual(found[0]["slug"], "pm-kisan")

    def test_csv_scope_validation(self):
        csv_text = (
            "slug,name_en,description_en,government_level,department_en,category,"
            "eligibility_summary_en,benefits_en,official_application_url,official_source_url,last_verified_date\n"
            "other-st,Invalid State Scheme,Test,Kerala,Dept,Agriculture,All,None,https://kerala.gov.in/,https://kerala.gov.in/,2026-01-15\n"
        )
        summary = import_csv_records(self.repo, csv_text)
        self.assertEqual(summary["imported_count"], 0)
        self.assertEqual(summary["skipped_count"], 1)


if __name__ == "__main__":
    unittest.main()
