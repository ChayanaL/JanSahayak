# JanSahayak (ಜನಸಹಾಯಕ)
## Bilingual AI-Powered Government Scheme Assistance System (English & Kannada)

JanSahayak is a civic-assistance platform built to help citizens—especially people in rural communities in Karnataka—discover verified **Central Government** and **Karnataka State Government** schemes, check eligibility transparently, follow document checklists, and interact via **Kannada (`kn-IN`) and Indian English (`en-IN`) voice or text**.

---

## 1. Project Overview & Scope

- **Geographical Scope**: Strictly scoped to **Central Government schemes applicable across India** and **Karnataka State Government schemes**. Schemes from other individual Indian states are intentionally excluded and rejected with an explicit notice in the assistant and CSV validator.
- **Languages**: Bilingual **English (`en`)** and **Kannada (`ಕನ್ನಡ` / `kn`)** interface, scheme dataset, eligibility explanations, document checklists, and voice interaction.
- **Database Integrity**: Backed by SQLite (`data/jansahayak.db`) containing **26 government scheme/portal records** (**16 Central**, **10 Karnataka State**; **17 `verified`**, **9 `partial`**) with explicit official portal URLs, official source URLs, verification dates, and honest `missing_fields_note` notices wherever state tenders, seasonal cut-offs, or department circulars vary.

---

## 2. Features

1. **Citizen Home Dashboard**: Responsive English/Kannada toggle, instant scheme search bar, 1-click Voice Assistant launch, module shortcuts, and clear non-authority disclaimer.
2. **Expanded Government Scheme Directory (26 Records)**:
   - Multi-word bilingual search (English & Kannada across names, descriptions, benefits, departments, categories, keywords, and slugs).
   - Filters for **Government Level** (`All` / `Karnataka State` / `Central`), **Category** (`Agriculture`, `Education`, `Healthcare`, `Women & Child Welfare`, `Employment`, `Financial Assistance`, `Housing`, `Social Welfare`), and **Verification Status** (`All` / `Verified` / `Partial`).
   - Separated **PMAY-G** (`pmay-gramin`, Central) and **Basava Vasati Yojana** (`basava-vasati-karnataka`, Karnataka State), and explicit classification of **Karnataka State Scholarship Portal (SSP)** (`karnataka-ssp-scholarships`) as a unified multi-department portal/resource.
   - Detailed scheme modal with interactive document checklists, numbered application steps, warnings, related schemes, and separate **Official Portal** + **Official Source** links.
3. **Bilingual Voice Assistant (Primary Provider: Gnani AI)**:
   - **STT (Gnani Prisma `prisma-v2.5`)**: Records microphone audio in-browser as 16 kHz mono WAV and sends it via `POST /api/voice/stt` (`kn-IN` / `en-IN`). Displays the recognized transcript before submitting, with Web Speech API and text fallback.
   - **TTS (Gnani Timbre v2.5 `timbre-v2.5`)**: Calls `POST /api/voice/tts` using `Saanvi` (`kn-IN`) for Kannada and `Kaveri` (`en-IN`) for English so Kannada pronunciation does not depend on Windows/browser Kannada voice packs. Supports loading indicator plus **Play, Pause, Resume, Stop, and Repeat** controls.
4. **Database-Grounded Citizen Assistant**: Bilingual TF-IDF + synonym expansion retrieval (`server/services/retrieval.ts`), missing-detail follow-up prompts, and optional server-side `@google/genai` synthesis strictly constrained to retrieved SQLite records.
5. **Rule-Based Eligibility Checker & Recommender**: Evaluates state scope, age, gender, occupation/target groups, BPL status, and annual income caps, returning `Satisfied`, `Not Satisfied`, `Missing`, and `Notes` alongside personalized recommendations.
6. **Application Guidance & Knowledge Graph**: Interactive checklists, step-by-step guidance, and a lightweight Knowledge Graph linking schemes, departments, categories, levels, and beneficiary groups.
7. **Admin Console**: First-run password bootstrap (or `ADMIN_PASSWORD` override), `scrypt` password hashing, Bearer token sessions, Origin CSRF checks, scheme CRUD, and strict CSV bulk import.
8. **Transferable Python / Flask Port (`/flask_port/`)**: Clean modular Flask + SQLite port sharing `server/db/schema.sql` and `data/jansahayak.db`.

---

## 3. Technologies & Dependencies

- **Live Full-Stack Runtime**: Node.js v22 (`node:sqlite`, `node:crypto`, `node:test`), TypeScript, Express.js (`express`), React 19, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React (`lucide-react`), Motion (`motion`), `@google/genai`, `dotenv`, `tsx`.
- **Voice AI Provider**: Gnani AI REST APIs (`https://api.vachana.ai/stt/v3` and `https://api.vachana.ai/api/v1/tts/inference`).
- **Python / Flask Port (`/flask_port/`)**: Python 3.11+, `Flask`, `Werkzeug`, `pytest` (listed in `requirements.txt` and `flask_port/requirements.txt`; stdlib unit tests also run via `unittest`).

---

## 4. Project Folder Structure

```text
.
├── .env.example                 # Template environment variables (zero secrets)
├── README.md                    # Documentation, setup guide & final test report
├── index.html                   # SPA HTML entry point
├── metadata.json                # Application metadata
├── package.json                 # Node.js dependencies & scripts (dev, build, lint, test)
├── requirements.txt             # Root reference to Python Flask port dependencies
├── server.ts                    # Express + Vite + API + Gnani Voice server (port 3000)
├── data/
│   └── jansahayak.db            # Persisted SQLite database (auto-synced to 26 records)
├── server/
│   ├── db/
│   │   ├── database.ts          # JanSahayakDB, idempotent syncSeedCatalog, Knowledge Graph
│   │   └── schema.sql           # SQLite schema & category constraints
│   ├── seed/
│   │   └── schemesData.ts       # 26 bilingual Central & Karnataka scheme records
│   └── services/
│       ├── assistant.ts         # Grounded bilingual Q&A orchestration
│       ├── csvImporter.ts       # Strict CSV validation & bulk import
│       ├── eligibility.ts       # Transparent rule-based eligibility evaluator
│       ├── gnaniSpeech.ts       # Server-side Gnani Prisma STT & Timbre v2.5 TTS client
│       ├── recommender.ts       # Citizen profile scheme recommender
│       └── retrieval.ts         # Bilingual EN/KN TF-IDF & synonym retrieval
├── src/
│   ├── App.tsx                  # Main React SPA shell & bilingual navigation
│   ├── components/
│   │   ├── AdminDashboard.tsx
│   │   ├── EligibilityAndRecommend.tsx
│   │   ├── GuidanceAndGraph.tsx
│   │   ├── SchemeBrowser.tsx
│   │   ├── SchemeDetailModal.tsx
│   │   └── VoiceAssistant.tsx
│   ├── i18n/translations.ts     # English & Kannada UI strings
│   ├── services/
│   │   ├── api.ts               # Typed REST API client
│   │   └── voiceService.ts      # 16 kHz WAV recorder + Gnani TTS/STT playback controls
│   └── types/scheme.ts          # Shared TypeScript interfaces
├── tests/
│   ├── gnaniVoice.test.ts       # Gnani STT/TTS, SSE & error-handling tests
│   └── jansahayak.test.ts       # DB seed/migration, search, eligibility, assistant & admin tests
└── flask_port/                  # Transferable Python / Flask + SQLite implementation
    ├── app.py
    ├── config.py
    ├── requirements.txt
    ├── models/database.py
    ├── services/
    ├── static/ & templates/
    └── tests/
```

---

## 5. Setup & Running Locally

### Option A — Primary Node.js + Express + React + SQLite Application
```bash
npm install
cp .env.example .env
# Add your GNANI_API_KEY (and optional GEMINI_API_KEY / ADMIN_PASSWORD) to .env
npm run dev       # Starts Express + Vite + SQLite on http://localhost:3000
npm run lint      # Runs TypeScript check (tsc --noEmit)
npm test          # Runs Node automated test suite (tests/*.test.ts)
npm run build     # Builds production frontend bundle to dist/
```

### Option B — Python / Flask + SQLite Port (`/flask_port/`)
```bash
cd flask_port
python3 -m venv .venv
source .venv/bin/activate
pip install -r ../requirements.txt
export ADMIN_PASSWORD="your-secure-password"
pytest -v
python app.py     # Starts Flask server on http://localhost:5000
```
*(Without external packages installed, stdlib tests still run with `python3 -m unittest flask_port/tests/test_core_stdlib.py -v`.)*

### Environment Variables (`.env.example`)
- `GNANI_API_KEY`: Required server-side key (`X-API-Key-ID`) from `https://app.gnani.ai/voice` for Gnani Prisma STT & Timbre v2.5 TTS.
- `GNANI_TTS_ENDPOINT` / `GNANI_STT_ENDPOINT`: Defaults to `https://api.vachana.ai/api/v1/tts/inference` and `https://api.vachana.ai/stt/v3`.
- `GNANI_TTS_MODEL` / `GNANI_STT_MODEL`: Defaults to `timbre-v2.5` and `prisma-v2.5`.
- `GNANI_TTS_KANNADA_VOICE` / `GNANI_TTS_ENGLISH_VOICE`: Defaults to `Saanvi` (`kn-IN`) and `Kaveri` (`en-IN`).
- `GEMINI_API_KEY`: Optional server-side key for grounded Gemini synthesis (assistant falls back deterministically without it).
- `ADMIN_PASSWORD`: Optional administrator password override (otherwise set via first-run UI bootstrap).
- `APP_URL`: Deployment URL.

---

## 6. Final Test Report (Executed 2026-12-13)

| Check | Scope | Result | Observed Details |
| :--- | :--- | :--- | :--- |
| TypeScript Check (`npm run lint`) | Full frontend + backend TypeScript (`tsc --noEmit`) | **Passed** | Exit code `0`, zero type or syntax errors |
| Production Bundle (`vite build`) | React + Tailwind SPA compilation | **Passed** | Production build succeeded cleanly |
| Node Automated Suite (`npm test`) | `tests/jansahayak.test.ts` + `tests/gnaniVoice.test.ts` | **Passed (17/17)** | Covered 26-scheme seeding, non-destructive legacy migration (`pmay-g-basava-vasati` -> `pmay-gramin` + `basava-vasati-karnataka`, SSP portal refresh, custom record preservation), EN/KN multi-token search, detail endpoints, eligibility, recommendations, bilingual assistant, admin auth/CRUD/CSV, and Gnani TTS/STT + error cases |
| Python Stdlib Unit Suite (`python3 -m unittest flask_port/tests/test_core_stdlib.py -v`) | `flask_port` DB repository, multi-token search, retrieval, eligibility & CSV validator | **Passed (4/4)** | Ran in `0.006s`, all 4 tests OK |
| Live Server & Database Verification (`http://127.0.0.1:3000`) | Persisted `data/jansahayak.db` + Express API | **Passed** | `GET /` `200`, `GET /api/health` (`schemesCount: 26`), `pmay-g-basava-vasati` `404`, `pmay-gramin` `200`, `basava-vasati-karnataka` `200`, all 10 new Central schemes `200`, EN/KN search, `/api/eligibility/check` (26), `/api/recommendations`, `/api/knowledge-graph` (68 nodes / 149 edges), EN & KN `/api/assistant/query` |
| Live Gnani Voice Verification (`http://127.0.0.1:3000`) | Live `/api/voice/tts` & `/api/voice/stt` round-trip | **Passed** | **KN TTS**: `200` (`Saanvi`, `kn-IN`, `audio/mpeg`, 62,208 bytes); **EN TTS**: `200` (`Kaveri`, `en-IN`, `audio/mpeg`, 49,536 bytes); **KN STT**: `200` (`ನಮಸ್ಕಾರ ಜನಸಹಾಯಕ ಕನ್ನಡ ಧ್ವನಿ ಪರೀಕ್ಷೆ ಯಶಸ್ವಿಯಾಗಿದೆ`); **EN STT**: `200` (`hello john sahayak english voice verification succeeded`) |

---

## 7. Known Limitations

- **Hardware Microphone & Speaker Playback**: Automated verification validated the live server `/api/voice/tts` and `/api/voice/stt` endpoints using real Gnani audio round-trips, but physical laptop microphone capture (`MediaRecorder`) and speaker output in Chrome/Edge must be manually verified by the user.
- **Official `.gov.in` Circular Changes (`partial` Status)**: Nine schemes/resources (`anna-bhagya-karnataka`, `basava-vasati-karnataka`, `karnataka-ssp-scholarships`, `pm-kusum`, `pmay-gramin`, `pmfby`, `raitha-vidya-nidhi-karnataka`, `sandhya-suraksha-karnataka`, `yuva-nidhi-karnataka`) are transparently marked `partial` because seasonal cut-off dates, state tender windows, RGRHCL/academic cohort rules, or grain-vs-DBT orders depend on active government notifications.
- **Online Voice Dependency**: Gnani Prisma STT and Timbre v2.5 TTS require internet access and a valid `GNANI_API_KEY`; rate-limited free/starter Gnani plans enforce ~1 request/second spacing. Scheme browsing, SQLite search, eligibility checking, and text assistant queries continue working locally without Gnani connectivity.
- **AI Studio Container Python Environment**: `pip3`, `Flask`, and `pytest` are not pre-installed in the AI Studio preview container; the live app runs via Node.js/Express while the Flask port is verified via Python's built-in `unittest` suite (`test_core_stdlib.py`).
