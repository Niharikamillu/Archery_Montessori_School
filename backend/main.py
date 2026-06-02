from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

import models
import schemas
import database

# Create tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(
    title="Archery Montessori School API",
    description="Backend API for Archery Montessori School Web Application",
    version="1.0.0",
    docs_url="/docs",
    redoc_url=None,
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/register", response_model=schemas.Enquiry, status_code=status.HTTP_201_CREATED)
def register_enquiry(enquiry: schemas.EnquiryCreate, db: Session = Depends(database.get_db)):
    try:
        db_enquiry = models.AdmissionEnquiry(
            parent_name=enquiry.parent_name,
            location=enquiry.location,
            child_name=enquiry.child_name,
            email=enquiry.email,
            assigned_class=enquiry.assigned_class.value,
            phone_number=enquiry.phone_number,
            message=enquiry.message
        )
        db.add(db_enquiry)
        db.commit()
        db.refresh(db_enquiry)
        return db_enquiry
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/enquiries", response_model=List[schemas.Enquiry])
def get_enquiries(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    enquiries = db.query(models.AdmissionEnquiry).offset(skip).limit(limit).all()
    return enquiries

# Trigger Uvicorn reload after installing email-validator
