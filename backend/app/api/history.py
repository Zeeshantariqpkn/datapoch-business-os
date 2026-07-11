from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.business import Business

router = APIRouter(
    prefix="/api",
    tags=["History"],
)


# ---------------------------------------------------
# Get All Businesses
# ---------------------------------------------------
@router.get("/history")
def history(db: Session = Depends(get_db)):
    businesses = (
        db.query(Business)
        .order_by(Business.id.desc())
        .all()
    )

    return businesses


# ---------------------------------------------------
# Get Single Business
# ---------------------------------------------------
@router.get("/history/{business_id}")
def get_business(
    business_id: int,
    db: Session = Depends(get_db),
):
    business = (
        db.query(Business)
        .filter(Business.id == business_id)
        .first()
    )

    if not business:
        raise HTTPException(
            status_code=404,
            detail="Business not found",
        )

    return business


# ---------------------------------------------------
# Delete Business
# ---------------------------------------------------
@router.delete("/history/{business_id}")
def delete_business(
    business_id: int,
    db: Session = Depends(get_db),
):
    business = (
        db.query(Business)
        .filter(Business.id == business_id)
        .first()
    )

    if not business:
        raise HTTPException(
            status_code=404,
            detail="Business not found",
        )

    db.delete(business)
    db.commit()

    return {
        "success": True,
        "message": "Business deleted successfully",
    }


# ---------------------------------------------------
# Update Business
# ---------------------------------------------------
@router.put("/history/{business_id}")
def update_business(
    business_id: int,
    payload: dict,
    db: Session = Depends(get_db),
):
    business = (
        db.query(Business)
        .filter(Business.id == business_id)
        .first()
    )

    if not business:
        raise HTTPException(
            status_code=404,
            detail="Business not found",
        )

    business.business_name = payload.get(
        "business_name",
        business.business_name,
    )

    business.industry = payload.get(
        "industry",
        business.industry,
    )

    business.country = payload.get(
        "country",
        business.country,
    )

    business.audience = payload.get(
        "audience",
        business.audience,
    )

    business.description = payload.get(
        "description",
        business.description,
    )

    business.business_plan = payload.get(
        "business_plan",
        business.business_plan,
    )

    business.landing_page = payload.get(
        "landing_page",
        business.landing_page,
    )

    business.marketing_plan = payload.get(
        "marketing_plan",
        business.marketing_plan,
    )

    business.social_posts = payload.get(
        "social_posts",
        business.social_posts,
    )

    business.email_campaign = payload.get(
        "email_campaign",
        business.email_campaign,
    )

    business.pitch_deck = payload.get(
        "pitch_deck",
        business.pitch_deck,
    )

    db.commit()
    db.refresh(business)

    return business