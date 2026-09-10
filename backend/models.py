import uuid
from datetime import datetime
from sqlalchemy import Column, String, Integer, Float, Text, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship

try:
    from .database import Base
except ImportError:
    from database import Base

def generate_uuid():
    return str(uuid.uuid4())

class User(Base):
    __tablename__ = "users"

    id = Column(String(36), primary_key=True, default=generate_uuid, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    
    # Farmer Profile & Location
    location_name = Column(String(150), default="Nashik, Maharashtra")
    latitude = Column(Float, default=19.9975)
    longitude = Column(Float, default=73.7898)
    main_crop = Column(String(100), default="Tomato")
    crop_age_days = Column(Integer, default=30)
    soil_type = Column(String(100), default="Loamy")
    irrigation_method = Column(String(100), default="Drip")
    notifications_enabled = Column(Boolean, default=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    scans = relationship("ScanRecord", back_populates="user", cascade="all, delete-orphan", order_by="desc(ScanRecord.created_at)")
    conversations = relationship("Conversation", back_populates="user", cascade="all, delete-orphan", order_by="desc(Conversation.updated_at)")
    alerts = relationship("WeatherAlert", back_populates="user", cascade="all, delete-orphan", order_by="desc(WeatherAlert.created_at)")
    field_scans = relationship("FieldPlotScan", back_populates="user", cascade="all, delete-orphan", order_by="desc(FieldPlotScan.created_at)")

class ScanRecord(Base):
    __tablename__ = "scan_records"

    id = Column(String(36), primary_key=True, default=generate_uuid, index=True)
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    
    crop_name = Column(String(100), nullable=False)
    image_path = Column(String(500), nullable=False)
    detected_disease = Column(String(150), nullable=False)
    confidence = Column(Float, nullable=False, default=0.0)
    
    risk_level = Column(String(50), nullable=False, default="Low")
    risk_score = Column(Integer, nullable=False, default=0)
    severity_level = Column(String(50), nullable=False, default="low")
    affected_area_percent = Column(Float, nullable=False, default=0.0)
    chlorosis_percent = Column(Float, nullable=False, default=0.0)
    necrosis_percent = Column(Float, nullable=False, default=0.0)
    healthy_foliage_percent = Column(Float, nullable=False, default=100.0)
    
    symptoms = Column(Text, nullable=True)
    treatment = Column(Text, nullable=True)
    organic_control = Column(Text, nullable=True)
    prevention = Column(Text, nullable=True)
    recovery = Column(Text, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow, index=True)

    user = relationship("User", back_populates="scans")

class Conversation(Base):
    __tablename__ = "conversations"

    id = Column(String(36), primary_key=True, default=generate_uuid, index=True)
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    title = Column(String(200), nullable=False, default="New Consultation")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow, index=True)

    user = relationship("User", back_populates="conversations")
    messages = relationship("ChatMessage", back_populates="conversation", cascade="all, delete-orphan", order_by="ChatMessage.created_at")

class ChatMessage(Base):
    __tablename__ = "chat_messages"

    id = Column(String(36), primary_key=True, default=generate_uuid, index=True)
    conversation_id = Column(String(36), ForeignKey("conversations.id", ondelete="CASCADE"), nullable=False, index=True)
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    
    role = Column(String(20), nullable=False) # "user" or "assistant"
    content = Column(Text, nullable=False)
    language = Column(String(20), default="auto") # "auto", "english", "hindi", "hinglish"
    image_path = Column(String(500), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, index=True)

    conversation = relationship("Conversation", back_populates="messages")

class WeatherAlert(Base):
    __tablename__ = "weather_alerts"

    id = Column(String(36), primary_key=True, default=generate_uuid, index=True)
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    
    location = Column(String(150), nullable=False)
    alert_type = Column(String(50), nullable=False) # "heavy_rain", "heat_stress", "strong_wind", "fungal_risk", "dry_spell", "cold_stress"
    severity = Column(String(20), nullable=False, default="advisory") # "high", "important", "advisory", "normal"
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    recommendation = Column(Text, nullable=False)
    weather_event = Column(String(100), nullable=True)
    forecast_time = Column(String(100), nullable=True)
    
    is_read = Column(Boolean, default=False)
    is_dismissed = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow, index=True)

    user = relationship("User", back_populates="alerts")


class FieldPlotScan(Base):
    __tablename__ = "field_plot_scans"

    id = Column(String(36), primary_key=True, default=generate_uuid, index=True)
    user_id = Column(String(36), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    
    plot_name = Column(String(150), nullable=False, default="Main Field Plot")
    crop_name = Column(String(100), nullable=False, default="Tomato")
    total_acreage = Column(Float, nullable=False, default=0.5)
    grid_type = Column(String(20), default="2x2")
    overall_health_score = Column(Integer, nullable=False, default=85)
    field_status = Column(String(50), default="Optimal")
    
    image_path = Column(String(500), nullable=True)
    grid_matrix_json = Column(Text, nullable=False)
    precision_savings_json = Column(Text, nullable=False)
    
    money_saved_inr = Column(Float, default=0.0)
    chemical_reduction_pct = Column(Float, default=0.0)
    hotspots_count = Column(Integer, default=0)
    
    created_at = Column(DateTime, default=datetime.utcnow, index=True)

    user = relationship("User", back_populates="field_scans")
