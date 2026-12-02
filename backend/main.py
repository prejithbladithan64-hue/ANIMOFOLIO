from datetime import datetime, timezone
from pathlib import Path
import json
import re
from typing import Literal, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator

app = FastAPI(
    title="ANIMOFOLIO Scientific Wildlife API",
    description="Specialised backend validation & research submission service for ANIMOFOLIO.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

SUBMISSIONS_FILE = Path(__file__).parent / "contact_submissions.jsonl"


class ContactSubmission(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: str = Field(..., min_length=5, max_length=160)
    topic: Literal["scientific_correction", "species_submission", "education"] = "scientific_correction"
    message: str = Field(..., min_length=12, max_length=3000)
    lang: Literal["en", "ta"] = "en"

    @field_validator("email")
    @classmethod
    def validate_email(cls, v: str) -> str:
        val = v.strip()
        if not re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", val):
            raise ValueError("Invalid email address format")
        return val


class SpeciesValidationPayload(BaseModel):
    id: str = Field(..., pattern=r"^[a-z0-9-]+$")
    scientificName: str = Field(..., min_length=4)
    category: Literal[
        "mammals",
        "birds",
        "reptiles",
        "amphibians",
        "freshwater_fish",
        "marine",
        "invertebrates",
    ]
    iucnStatus: Literal["CR", "EN", "VU", "NT", "LC", "DD"]
    iucnAssessmentDate: str = Field(..., min_length=4)
    tamilName: str = Field(..., min_length=2)
    sourceCitation: Optional[str] = None


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "service": "animofolio-fastapi",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


@app.post("/api/contact")
def submit_contact(payload: ContactSubmission):
    record = {
        "name": payload.name.strip(),
        "email": str(payload.email),
        "topic": payload.topic,
        "message": payload.message.strip(),
        "lang": payload.lang,
        "received_at": datetime.now(timezone.utc).isoformat(),
    }
    try:
        with SUBMISSIONS_FILE.open("a", encoding="utf-8") as f:
            f.write(json.dumps(record, ensure_ascii=False) + "\n")
    except OSError as exc:
        raise HTTPException(status_code=500, detail=f"Storage error: {exc}") from exc

    return {
        "status": "accepted",
        "message": "Your scientific inquiry has been validated and recorded.",
        "received_at": record["received_at"],
    }


class MeasurementRecord(BaseModel):
    min: float
    max: float
    unit: str = Field(..., min_length=1, max_length=16)
    sex_age: str = Field(..., min_length=2, max_length=80)
    context: str = Field(..., min_length=2, max_length=200)
    source: str = Field(..., min_length=2, max_length=200)
    verified: bool = True
    last_verified: str = Field(..., min_length=4, max_length=32)


class IntelligenceValidationPayload(BaseModel):
    species_id: str = Field(..., pattern=r"^[a-z0-9-]+$")
    measurements: list[MeasurementRecord] = []
    unique_abilities: list[str] = []


@app.post("/api/species/validate")
def validate_species_schema(payload: SpeciesValidationPayload):
    return {
        "valid": True,
        "species_id": payload.id,
        "message": "Species record conforms to ANIMOFOLIO Firestore schema.",
    }


@app.post("/api/intelligence/validate")
def validate_intelligence_schema(payload: IntelligenceValidationPayload):
    return {
        "valid": True,
        "species_id": payload.species_id,
        "measurement_count": len(payload.measurements),
        "message": "Animal intelligence specification conforms to ANIMOFOLIO v2.0 schema.",
    }
