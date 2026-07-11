from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/workspace", tags=["Workspace"])


class LandingRequest(BaseModel):
    business_name: str
    industry: str
    description: str


@router.post("/landing")
def generate_landing(data: LandingRequest):

    return {
        "title": f"{data.business_name}",
        "subtitle": f"The Future of {data.industry}",
        "hero": data.description,

        "features": [
            "AI Powered",
            "Fast & Secure",
            "Cloud Based",
            "24/7 Support"
        ],

        "cta": "Get Started Today"
    }