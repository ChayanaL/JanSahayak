from typing import Any, Dict, List, Optional
from .retrieval import retrieve_relevant_schemes

DISCLAIMER_EN = (
    "JanSahayak is an information-assistance tool, not a government authority. "
    "Final eligibility is determined by the concerned government department."
)
DISCLAIMER_KN = (
    "ಜನಸಹಾಯಕವು ಮಾಹಿತಿ ಸಹಾಯಕ ಸಾಧನವಾಗಿದೆ, ಸರ್ಕಾರಿ ಪ್ರಾಧಿಕಾರವಲ್ಲ. "
    "ಅಂತಿಮ ಅರ್ಹತೆಯನ್ನು ಸಂಬಂಧಪಟ್ಟ ಸರ್ಕಾರಿ ಇಲಾಖೆಯೇ ನಿರ್ಧರಿಸುತ್ತದೆ."
)


def answer_citizen_query(
    schemes: List[Dict[str, Any]],
    query: str,
    language: str = "en",
    profile: Optional[Dict[str, Any]] = None,
) -> Dict[str, Any]:
    matched = retrieve_relevant_schemes(schemes, query, limit=4)
    if not matched:
        ans_en = "No verified Central or Karnataka scheme matched your query in our database."
        ans_kn = "ನಮ್ಮ ದತ್ತಾಂಶದಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಕೇಂದ್ರ ಅಥವಾ ಕರ್ನಾಟಕ ಯೋಜನೆ ಕಂಡುಬಂದಿಲ್ಲ."
    else:
        lines_en = [
            f"{i + 1}. {s['name_en']} ({s['government_level']}): {s['benefits_en']} Source: {s['official_application_url']}"
            for i, s in enumerate(matched[:3])
        ]
        lines_kn = [
            f"{i + 1}. {s.get('name_kn') or s['name_en']}: {s.get('benefits_kn') or s['benefits_en']} ಕೊಂಡಿ: {s['official_application_url']}"
            for i, s in enumerate(matched[:3])
        ]
        ans_en = "Verified matching schemes: " + " ".join(lines_en)
        ans_kn = "ಪರಿಶೀಲಿಸಿದ ಯೋಜನೆಗಳು: " + " ".join(lines_kn)

    return {
        "language": language,
        "answer_en": ans_en,
        "answer_kn": ans_kn,
        "spoken_text": ans_kn if language == "kn" else ans_en,
        "matched_schemes": matched,
        "disclaimer_en": DISCLAIMER_EN,
        "disclaimer_kn": DISCLAIMER_KN,
    }
