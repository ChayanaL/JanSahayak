import math
import re
from typing import Any, Dict, List, Set

CONCEPT_EXPANSIONS = [
    (
        ["farmer", "farmers", "agriculture", "crop", "kisan", "raitha", "kcc", "solar", "kusum", "ರೈತ", "ರೈತರಿಗೆ", "ಕೃಷಿ", "ಬೆಳೆ", "ಸೌರ"],
        ["farmer", "agriculture", "pm-kisan", "pmfby", "raitha", "crop", "kcc", "kusum"],
    ),
    (
        ["student", "students", "scholarship", "education", "poshan", "meal", "ವಿದ್ಯಾರ್ಥಿ", "ವಿದ್ಯಾರ್ಥಿವೇತನ", "ಶಿಕ್ಷಣ", "ಪೋಷಣ್"],
        ["student", "scholarship", "education", "ssp", "raitha vidya nidhi", "poshan"],
    ),
    (
        ["woman", "women", "girl", "bus", "shg", "nrlm", "sanjeevini", "ಮಹಿಳೆ", "ಮಹಿಳೆಯರಿಗೆ", "ಗೃಹ ಲಕ್ಷ್ಮಿ", "ಶಕ್ತಿ", "ಸ್ವಸಹಾಯ"],
        ["woman", "women", "gruha lakshmi", "shakti", "sukanya", "day-nrlm", "shg"],
    ),
    (
        ["employment", "job", "mgnrega", "nrega", "pmegp", "mudra", "loan", "subsidy", "ಉದ್ಯೋಗ", "ಮನರೇಗಾ", "ಸಾಲ"],
        ["employment", "mgnrega", "pmegp", "mudra", "vishwakarma", "yuva nidhi"],
    ),
    (
        ["pension", "widow", "disability", "senior", "nsap", "water", "jal jeevan", "insurance", "pmjjby", "pmsby", "ಪಿಂಚಣಿ", "ವಿಮೆ", "ನೀರು"],
        ["nsap", "sandhya suraksha", "jal jeevan", "pmjjby", "pmsby", "pension", "insurance"],
    ),
    (
        ["house", "housing", "pmay", "basava vasati", "ashraya", "ಮನೆ", "ವಸತಿ"],
        ["housing", "pmay-gramin", "basava vasati", "gruha jyothi"],
    ),
]


def tokenize(text: str) -> List[str]:
    cleaned = re.sub(r"[^\w\s-]", " ", text.lower(), flags=re.UNICODE)
    return [t for t in cleaned.split() if len(t) >= 2]


def expand_terms(query: str) -> List[str]:
    lower = query.lower()
    terms: Set[str] = set(tokenize(query))
    for triggers, boosts in CONCEPT_EXPANSIONS:
        if any(trg in lower for trg in triggers):
            terms.update(boosts)
    return list(terms)


def retrieve_relevant_schemes(
    schemes: List[Dict[str, Any]], query: str, limit: int = 4
) -> List[Dict[str, Any]]:
    terms = expand_terms(query)
    if not terms:
        return []

    docs = []
    for s in schemes:
        full_text = " ".join(
            [
                s.get("slug", ""),
                s.get("name_en", ""),
                s.get("name_kn") or "",
                s.get("description_en", ""),
                s.get("description_kn") or "",
                s.get("category", ""),
                s.get("keywords", ""),
            ]
        ).lower()
        docs.append((s, full_text))

    n_docs = max(len(docs), 1)
    scored = []
    for s, text in docs:
        score = 0.0
        for term in terms:
            tf = text.count(term)
            if tf <= 0:
                continue
            df = sum(1 for _, t in docs if term in t)
            idf = math.log(1 + (n_docs - df + 0.5) / (df + 0.5))
            score += min(tf, 4) * idf
        if score > 0.35:
            scored.append((score, s))

    scored.sort(key=lambda item: item[0], reverse=True)
    return [item[1] for item in scored[:limit]]
