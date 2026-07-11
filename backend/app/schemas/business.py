from pydantic import BaseModel


class BusinessRequest(BaseModel):
    business_name: str
    industry: str
    country: str
    audience: str
    description: str


class BusinessResponse(BaseModel):
    id: int

    business_plan: str

    landing_page: str

    marketing_plan: str

    social_posts: str

    email_campaign: str

    pitch_deck: str

    class Config:
        from_attributes = True