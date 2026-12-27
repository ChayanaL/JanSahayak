import os
import secrets
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
ROOT_DIR = BASE_DIR.parent


class Config:
    SECRET_KEY = os.environ.get("SESSION_SECRET") or secrets.token_hex(32)
    DATABASE_PATH = os.environ.get(
        "JANSAHAYAK_DB_PATH",
        str(ROOT_DIR / "data" / "jansahayak.db"),
    )
    SCHEMA_PATH = str(ROOT_DIR / "server" / "db" / "schema.sql")
    ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "")
    GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "")
