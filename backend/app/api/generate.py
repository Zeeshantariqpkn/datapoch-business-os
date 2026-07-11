from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.business import (
    BusinessRequest,
    BusinessResponse,
)
from app.services.ai_service import generate_business

router = APIRouter(
    prefix="/api",
    tags=["AI Generator"],
)


@router.post(
    "/generate",
    response_model=BusinessResponse,
)
def generate(
    data: BusinessRequest,
    db: Session = Depends(get_db),
):
    try:

        result = generate_business(data, db)

        return result

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Business generation failed: {str(e)}",
        )