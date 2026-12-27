from typing import Any, Dict, List


def evaluate_scheme_eligibility(scheme: Dict[str, Any], profile: Dict[str, Any]) -> Dict[str, Any]:
    satisfied: List[Dict[str, str]] = []
    not_satisfied: List[Dict[str, str]] = []
    missing: List[Dict[str, str]] = []

    state = (profile.get("state") or "").strip().lower()
    eligible_states = [s.lower() for s in scheme.get("eligible_states", [])]

    if not state:
        missing.append({"field": "state", "detail": "State of residence not provided."})
    elif state == "karnataka" and ("karnataka" in eligible_states or "all india" in eligible_states):
        satisfied.append({"field": "state", "detail": "Karnataka residents are covered."})
    elif "all india" in eligible_states:
        satisfied.append({"field": "state", "detail": "Central scheme applies across India."})
    else:
        not_satisfied.append({"field": "state", "detail": "Restricted to Karnataka residents."})

    min_age = scheme.get("min_age")
    max_age = scheme.get("max_age")
    age = profile.get("age")
    if min_age is not None or max_age is not None:
        if age is None:
            missing.append({"field": "age", "detail": "Age is required for this scheme."})
        else:
            min_ok = min_age is None or age >= min_age
            max_ok = max_age is None or age <= max_age
            if min_ok and max_ok:
                satisfied.append({"field": "age", "detail": f"Age {age} meets age criteria."})
            else:
                not_satisfied.append({"field": "age", "detail": f"Age {age} is outside allowed range."})

    gender_req = scheme.get("gender_restriction", "any")
    gender = (profile.get("gender") or "").lower()
    if gender_req != "any":
        if not gender:
            missing.append({"field": "gender", "detail": f"Requires {gender_req} beneficiary."})
        elif gender == gender_req:
            satisfied.append({"field": "gender", "detail": "Beneficiary gender matches."})
        else:
            not_satisfied.append({"field": "gender", "detail": f"Restricted to {gender_req}."})

    income_limit = scheme.get("income_limit")
    annual_income = profile.get("annual_income")
    if income_limit is not None:
        if annual_income is None:
            missing.append({"field": "annual_income", "detail": f"Income cap ₹{income_limit}."})
        elif annual_income <= income_limit:
            satisfied.append({"field": "annual_income", "detail": "Income is within limit."})
        else:
            not_satisfied.append({"field": "annual_income", "detail": "Income exceeds limit."})

    if not_satisfied:
        overall = "not_matched"
    elif missing:
        overall = "needs_more_info"
    else:
        overall = "potentially_eligible"

    return {
        "scheme": scheme,
        "overall_status": overall,
        "satisfied": satisfied,
        "not_satisfied": not_satisfied,
        "missing": missing,
    }
