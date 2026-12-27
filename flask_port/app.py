from functools import wraps
from flask import Flask, jsonify, render_template, request, session
from config import Config
from models.database import SchemeRepository
from services.assistant import answer_citizen_query
from services.csv_importer import import_csv_records
from services.eligibility import evaluate_scheme_eligibility


def create_app(config_override=None) -> Flask:
    app = Flask(__name__)
    app.config.from_object(Config)
    if config_override:
        app.config.update(config_override)

    repo = SchemeRepository(app.config["DATABASE_PATH"], app.config["SCHEMA_PATH"])
    app.extensions["repo"] = repo

    def require_admin(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            if not session.get("is_admin"):
                return jsonify({"error": "Administrator authentication required."}), 401
            return fn(*args, **kwargs)

        return wrapper

    @app.get("/")
    def index():
        return render_template("index.html")

    @app.get("/api/health")
    def health():
        return jsonify({"ok": True, "schemesCount": len(repo.list_schemes())})

    @app.get("/api/schemes")
    def list_schemes():
        search = request.args.get("search")
        category = request.args.get("category")
        level = request.args.get("level")
        return jsonify({"schemes": repo.list_schemes(search=search, category=category, level=level)})

    @app.get("/api/schemes/<id_or_slug>")
    def scheme_detail(id_or_slug: str):
        scheme = repo.get_scheme(id_or_slug)
        if not scheme:
            return jsonify({"error": "Scheme not found."}), 404
        return jsonify({"scheme": scheme})

    @app.post("/api/assistant/query")
    def assistant_query():
        body = request.get_json(silent=True) or {}
        query = (body.get("query") or "").strip()
        if not query:
            return jsonify({"error": "Query text is required."}), 400
        lang = "kn" if body.get("language") == "kn" else "en"
        schemes = repo.list_schemes()
        return jsonify(answer_citizen_query(schemes, query, lang, body.get("profile")))

    @app.post("/api/eligibility/check")
    def eligibility_check():
        body = request.get_json(silent=True) or {}
        profile = body.get("profile")
        if not isinstance(profile, dict):
            return jsonify({"error": "Citizen profile is required."}), 400
        schemes = repo.list_schemes()
        evaluations = [evaluate_scheme_eligibility(s, profile) for s in schemes]
        return jsonify({"evaluations": evaluations})

    @app.post("/api/admin/login")
    def admin_login():
        body = request.get_json(silent=True) or {}
        password = body.get("password") or ""
        env_pw = app.config.get("ADMIN_PASSWORD") or ""
        valid = (password == env_pw and bool(env_pw)) or repo.verify_admin_password(password)
        if not valid:
            return jsonify({"error": "Invalid administrator password."}), 401
        session["is_admin"] = True
        return jsonify({"ok": True})

    @app.post("/api/admin/import-csv")
    @require_admin
    def admin_import_csv():
        body = request.get_json(silent=True) or {}
        csv_text = body.get("csv_text") or ""
        if not csv_text.strip():
            return jsonify({"error": "csv_text is required."}), 400
        return jsonify(import_csv_records(repo, csv_text))

    return app


if __name__ == "__main__":
    application = create_app()
    application.run(host="0.0.0.0", port=5000, debug=False)
