import hashlib
import hmac
import json
import os
import re
import sqlite3
from pathlib import Path
from typing import Any, Dict, List, Optional


JSON_LIST_FIELDS = {
    "eligible_states",
    "occupations",
    "target_groups",
    "required_documents_en",
    "required_documents_kn",
    "application_steps_en",
    "application_steps_kn",
}


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return slug[:80]


def row_to_dict(row: sqlite3.Row) -> Dict[str, Any]:
    data = dict(row)
    for field in JSON_LIST_FIELDS:
        raw = data.get(field)
        try:
            data[field] = json.loads(raw) if raw else []
        except json.JSONDecodeError:
            data[field] = []
    return data


class SchemeRepository:
    def __init__(self, db_path: str, schema_path: str):
        self.db_path = db_path
        self.schema_path = schema_path
        self._mem_conn: Optional[sqlite3.Connection] = None
        if db_path != ":memory:":
            Path(db_path).parent.mkdir(parents=True, exist_ok=True)
        else:
            self._mem_conn = sqlite3.connect(":memory:")
            self._mem_conn.row_factory = sqlite3.Row
            self._mem_conn.execute("PRAGMA foreign_keys = ON;")
        self._init_schema()

    def _connect(self) -> sqlite3.Connection:
        if self._mem_conn is not None:
            return self._mem_conn
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys = ON;")
        return conn

    def _init_schema(self) -> None:
        with open(self.schema_path, "r", encoding="utf-8") as f:
            schema_sql = f.read()
        conn = self._connect()
        conn.executescript(schema_sql)
        conn.commit()
        if self._mem_conn is None:
            conn.close()

    def list_schemes(
        self,
        search: Optional[str] = None,
        category: Optional[str] = None,
        level: Optional[str] = None,
    ) -> List[Dict[str, Any]]:
        clauses = []
        params: List[Any] = []
        if category and category != "All":
            clauses.append("category = ?")
            params.append(category)
        if level and level != "All":
            clauses.append("government_level = ?")
            params.append(level)
        if search and search.strip():
            for token in [t.strip() for t in search.strip().split() if t.strip()]:
                like = f"%{token}%"
                clauses.append(
                    "(name_en LIKE ? OR COALESCE(name_kn, '') LIKE ? OR description_en LIKE ? "
                    "OR COALESCE(description_kn, '') LIKE ? OR benefits_en LIKE ? OR COALESCE(benefits_kn, '') LIKE ? "
                    "OR department_en LIKE ? OR COALESCE(department_kn, '') LIKE ? OR keywords LIKE ? OR category LIKE ? OR slug LIKE ?)"
                )
                params.extend([like] * 11)

        where = f"WHERE {' AND '.join(clauses)}" if clauses else ""
        sql = (
            f"SELECT * FROM schemes {where} "
            "ORDER BY CASE WHEN government_level = 'Karnataka State' THEN 0 ELSE 1 END, name_en ASC"
        )
        with self._connect() as conn:
            rows = conn.execute(sql, params).fetchall()
        return [row_to_dict(r) for r in rows]

    def get_scheme(self, id_or_slug: str) -> Optional[Dict[str, Any]]:
        with self._connect() as conn:
            if str(id_or_slug).isdigit():
                row = conn.execute(
                    "SELECT * FROM schemes WHERE id = ?", (int(id_or_slug),)
                ).fetchone()
            else:
                row = conn.execute(
                    "SELECT * FROM schemes WHERE slug = ?", (id_or_slug,)
                ).fetchone()
        return row_to_dict(row) if row else None

    def create_scheme(self, data: Dict[str, Any]) -> Dict[str, Any]:
        slug = slugify(data.get("slug") or data["name_en"])
        if self.get_scheme(slug):
            raise ValueError(f"Duplicate scheme slug: {slug}")
        with self._connect() as conn:
            cur = conn.execute(
                """
                INSERT INTO schemes (
                    slug, name_en, name_kn, description_en, description_kn,
                    government_level, department_en, department_kn, category,
                    eligibility_summary_en, eligibility_summary_kn,
                    min_age, max_age, income_limit, income_note_en, income_note_kn,
                    eligible_states, occupations, target_groups, gender_restriction,
                    required_documents_en, required_documents_kn,
                    benefits_en, benefits_kn,
                    application_steps_en, application_steps_kn,
                    warnings_en, warnings_kn,
                    official_application_url, official_source_url,
                    last_verified_date, verification_status, missing_fields_note, keywords
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    slug,
                    data["name_en"].strip(),
                    data.get("name_kn"),
                    data["description_en"].strip(),
                    data.get("description_kn"),
                    data["government_level"],
                    data["department_en"].strip(),
                    data.get("department_kn"),
                    data["category"],
                    data["eligibility_summary_en"].strip(),
                    data.get("eligibility_summary_kn"),
                    data.get("min_age"),
                    data.get("max_age"),
                    data.get("income_limit"),
                    data.get("income_note_en"),
                    data.get("income_note_kn"),
                    json.dumps(data.get("eligible_states") or ["Karnataka"]),
                    json.dumps(data.get("occupations") or ["any"]),
                    json.dumps(data.get("target_groups") or ["general"]),
                    data.get("gender_restriction", "any"),
                    json.dumps(data.get("required_documents_en") or []),
                    json.dumps(data.get("required_documents_kn") or []),
                    data["benefits_en"].strip(),
                    data.get("benefits_kn"),
                    json.dumps(data.get("application_steps_en") or []),
                    json.dumps(data.get("application_steps_kn") or []),
                    data.get("warnings_en"),
                    data.get("warnings_kn"),
                    data["official_application_url"].strip(),
                    data["official_source_url"].strip(),
                    data["last_verified_date"].strip(),
                    data.get("verification_status", "needs_review"),
                    data.get("missing_fields_note"),
                    data.get("keywords", ""),
                ),
            )
            scheme_id = cur.lastrowid
        created = self.get_scheme(str(scheme_id))
        assert created is not None
        return created

    def delete_scheme(self, scheme_id: int) -> bool:
        with self._connect() as conn:
            cur = conn.execute("DELETE FROM schemes WHERE id = ?", (scheme_id,))
            return cur.rowcount > 0

    def has_admin_user(self) -> bool:
        with self._connect() as conn:
            row = conn.execute("SELECT COUNT(*) as total FROM admin_users").fetchone()
            return bool(row["total"] > 0)

    def create_admin_user(self, username: str, password: str) -> None:
        salt = os.urandom(16).hex()
        pw_hash = hashlib.scrypt(
            password.encode("utf-8"), salt=salt.encode("utf-8"), n=16384, r=8, p=1, dklen=64
        ).hex()
        with self._connect() as conn:
            conn.execute(
                "INSERT INTO admin_users (username, password_hash, salt) VALUES (?, ?, ?)",
                (username, pw_hash, salt),
            )

    def verify_admin_password(self, password: str, username: str = "admin") -> bool:
        with self._connect() as conn:
            row = conn.execute(
                "SELECT password_hash, salt FROM admin_users WHERE username = ?",
                (username,),
            ).fetchone()
        if not row:
            return False
        derived = hashlib.scrypt(
            password.encode("utf-8"),
            salt=row["salt"].encode("utf-8"),
            n=16384,
            r=8,
            p=1,
            dklen=64,
        ).hex()
        return hmac.compare_digest(derived, row["password_hash"])
