from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db
from app.models.business import Business

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/stats")
def dashboard_stats(db: Session = Depends(get_db)):

    total = db.query(Business).count()

    industries = (
        db.query(
            Business.industry,
            func.count(Business.id)
        )
        .group_by(Business.industry)
        .all()
    )

    countries = (
        db.query(
            Business.country,
            func.count(Business.id)
        )
        .group_by(Business.country)
        .all()
    )

    return {
        "total_businesses": total,
        "industries": [
            {
                "industry": i[0],
                "count": i[1]
            }
            for i in industries
        ],
        "countries": [
            {
                "country": c[0],
                "count": c[1]
            }
            for c in countries
        ]
    }