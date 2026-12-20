
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.db.models import User, Order
from app.api.deps import get_current_user


router = APIRouter(prefix="/orders", tags=["Orders"])


class OrderCreate(BaseModel):
    title: str = Field(min_length=2, max_length=200)
    description: str = ""


class OrderResponse(BaseModel):
    id: int
    title: str
    description: str
    status: str

    model_config = {"from_attributes": True}


@router.post("/", response_model=OrderResponse)
def create_order(
    data: OrderCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    order = Order(
        user_id=current_user.id,
        title=data.title,
        description=data.description,
    )

    db.add(order)
    db.commit()
    db.refresh(order)

    return order


@router.get("/", response_model=list[OrderResponse])
def list_orders(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return (
        db.query(Order)
        .filter(Order.user_id == current_user.id)
        .order_by(Order.id.desc())
        .all()
    )


@router.get("/{order_id}", response_model=OrderResponse)
def get_order(
    order_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    order = db.query(Order).filter(
        Order.id == order_id,
        Order.user_id == current_user.id,
    ).first()

    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    return order

