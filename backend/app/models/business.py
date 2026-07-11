from sqlalchemy import Column, Integer, String, Text

from app.database import Base


class Business(Base):
    __tablename__ = "businesses"

    id = Column(Integer, primary_key=True, index=True)

    business_name = Column(String, nullable=False)

    industry = Column(String, nullable=False)

    country = Column(String, nullable=False)

    audience = Column(String, nullable=False)

    description = Column(Text)

    # AI Generated Content
    business_plan = Column(Text)

    landing_page = Column(Text)

    marketing_plan = Column(Text)

    social_posts = Column(Text)

    email_campaign = Column(Text)

    pitch_deck = Column(Text)