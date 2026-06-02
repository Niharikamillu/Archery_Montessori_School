from pydantic import BaseModel, EmailStr, Field, field_validator
from typing import Optional
from datetime import datetime
from enum import Enum

class ClassNameEnum(str, Enum):
    junior_prekg = "Junior-PreKG"
    senior_prekg = "Senior-PreKG"
    nursery = "Nursery"
    lkg = "LKG"
    ukg = "UKG"

class EnquiryBase(BaseModel):
    parent_name: str = Field(..., min_length=1)
    location: str = Field(..., min_length=1)
    child_name: str = Field(..., min_length=1)
    email: EmailStr
    assigned_class: ClassNameEnum
    phone_number: str = Field(..., min_length=10, max_length=10)
    message: Optional[str] = None

    @field_validator('phone_number')
    @classmethod
    def validate_phone(cls, v: str) -> str:
        if not v.isdigit():
            raise ValueError("Phone number must contain only 10 digits")
        return v

class EnquiryCreate(EnquiryBase):
    pass

class Enquiry(EnquiryBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
