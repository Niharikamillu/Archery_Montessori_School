from sqlalchemy import Column, Integer, String, DateTime, Text
from sqlalchemy.sql import func
from database import Base

class AdmissionEnquiry(Base):
    __tablename__ = "admission_enquiries"

    id = Column(Integer, primary_key=True, index=True)
    parent_name = Column(String, nullable=False)
    location = Column(String, nullable=False)
    child_name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    assigned_class = Column(String, nullable=False)
    phone_number = Column(String, nullable=False)
    message = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
