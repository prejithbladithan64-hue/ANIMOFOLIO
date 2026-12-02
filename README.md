# ANIMOFOLIO — 3D Indian Wildlife Encyclopedia

**Tagline:** *Explore. Discover. Understand the Wild.*

ANIMOFOLIO is a bilingual (English & Tamil) interactive 3D wildlife encyclopedia and scientific research platform covering India's biodiversity.

## Project Structure

- `frontend/` — Vite + HTML5/CSS3/ES6 + Three.js (WebGL) + GSAP + Firebase v11 modular SDK
  - `src/animations/engine.js` — Master 15-category animation system (GSAP ScrollTrigger, page transitions, 3D card tilt, magnetic buttons, counters, custom pointer cursor, reduced-motion support)
  - `src/three/` — Interactive 3D Hero Biome, 3D Animal Specimen Viewer, and 3D Interactive Anatomy Lab
  - `src/data/` — Scientifically verified Indian fauna catalogue (all 7 taxonomic groups, 33-point profile schema, IUCN assessment dates, present-day vs historical range)
  - `src/i18n/translations.js` — Complete English & Tamil translations
  - `src/pages/` — All 12 pages (Home, Explore, Categories, Animal Profile, Compare, 3D Anatomy, Habitats, India Map, Endangered, Knowledge Centre, About, Contact)
- `backend/` — Python FastAPI service (`main.py`) for validated contact submissions and species schema validation
- `firebase/` — `firebase.json`, `firestore.rules`, `storage.rules`, `firestore.indexes.json`

## Running Locally

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### Firebase Setup
1. Copy `frontend/.env.example` to `frontend/.env` and add your Firebase Web App credentials (`VITE_FIREBASE_*`).
2. Deploy rules and hosting from `firebase/` using Firebase CLI.
