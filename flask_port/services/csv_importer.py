import csv
import io
from typing import Any, Dict, List
from urllib.parse import urlparse

VALID_LEVELS = {"Central", "Karnataka State"}
VALID_CATEGORIES = {
    "Agriculture",
    "Education",
    "Healthcare",
    "Women & Child Welfare",
    "Employment",
    "Financial Assistance",
    "Housing",
    "Social Welfare",
}


def is_valid_url(url: str) -> bool:
    parsed = urlparse(url)
    return parsed.scheme in {"http", "https"} and bool(parsed.netloc)


def import_csv_records(repo: Any, csv_text: str) -> Dict[str, Any]:
    reader = csv.DictReader(io.StringIO(csv_text))
    imported = 0
    skipped = 0
    errors: List[Dict[str, Any]] = []

    for idx, row in enumerate(reader, start=2):
        level = (row.get("government_level") or "").strip()
        cat = (row.get("category") or "").strip()
        app_url = (row.get("official_application_url") or "").strip()
        src_url = (row.get("official_source_url") or "").strip()

        if level not in VALID_LEVELS:
            skipped += 1
            errors.append({"row": idx, "message": "Only Central or Karnataka State schemes allowed."})
            continue
        if cat not in VALID_CATEGORIES:
            skipped += 1
            errors.append({"row": idx, "message": f"Invalid category: {cat}"})
            continue
        if not is_valid_url(app_url) or not is_valid_url(src_url):
            skipped += 1
            errors.append({"row": idx, "message": "Official URLs must be valid http(s) URLs."})
            continue

        try:
            repo.create_scheme(
                {
                    "slug": row.get("slug") or None,
                    "name_en": row.get("name_en", ""),
                    "name_kn": row.get("name_kn") or None,
                    "description_en": row.get("description_en", ""),
                    "description_kn": row.get("description_kn") or None,
                    "government_level": level,
                    "department_en": row.get("department_en", ""),
                    "department_kn": row.get("department_kn") or None,
                    "category": cat,
                    "eligibility_summary_en": row.get("eligibility_summary_en", ""),
                    "eligibility_summary_kn": row.get("eligibility_summary_kn") or None,
                    "benefits_en": row.get("benefits_en", ""),
                    "benefits_kn": row.get("benefits_kn") or None,
                    "official_application_url": app_url,
                    "official_source_url": src_url,
                    "last_verified_date": row.get("last_verified_date") or "2026-01-15",
                    "verification_status": row.get("verification_status") or "needs_review",
                    "keywords": row.get("keywords") or "",
                }
            )
            imported += 1
        except Exception as exc:
            skipped += 1
            errors.append({"row": idx, "message": str(exc)})

    return {"imported_count": imported, "skipped_count": skipped, "errors": errors}
