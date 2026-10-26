from datetime import date, datetime
from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, ConfigDict, EmailStr

WidgetTypeLiteral = Literal["single_value", "table", "formula", "currency"]


class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str | None = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    email: EmailStr
    name: str | None = None
    avatar_color: str | None = None
    avatar_icon: str | None = None
    last_change_at: datetime | None = None


class UserUpdate(BaseModel):
    name: str | None = None
    avatar_color: str | None = None
    avatar_icon: str | None = None


class PasswordChange(BaseModel):
    current_password: str
    new_password: str


class EmailChange(BaseModel):
    new_email: EmailStr
    current_password: str


class AccountDelete(BaseModel):
    current_password: str


class WidgetEntryCreate(BaseModel):
    label: str | None = None
    amount: Decimal
    entry_date: date
    position: int = 0


class WidgetEntryUpdate(BaseModel):
    label: str | None = None
    amount: Decimal | None = None
    entry_date: date | None = None
    position: int | None = None


class WidgetEntryOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    label: str | None
    amount: Decimal
    entry_date: date
    position: int
    created_at: datetime


class WidgetCreate(BaseModel):
    type: WidgetTypeLiteral
    label: str
    position: int = 0
    config: dict | None = None


class WidgetUpdate(BaseModel):
    label: str | None = None
    position: int | None = None
    config: dict | None = None


class WidgetOut(BaseModel):
    id: int
    tab_id: int
    type: WidgetTypeLiteral
    label: str
    position: int
    config: dict | None
    created_at: datetime
    updated_at: datetime | None
    entries: list[WidgetEntryOut] = []
    value: Decimal | None = None


class TabCreate(BaseModel):
    name: str
    color: str
    position: int = 0


class TabUpdate(BaseModel):
    name: str | None = None
    color: str | None = None
    position: int | None = None


class TabOut(BaseModel):
    id: int
    name: str
    color: str
    position: int
    is_home: bool
    created_at: datetime
    widgets: list[WidgetOut] = []


class PinCreate(BaseModel):
    widget_id: int
    position: int = 0


class PinUpdate(BaseModel):
    position: int


class PinOut(BaseModel):
    id: int
    position: int
    # dane zakładki ŹRÓDŁOWEJ widgetu - do pokolorowania karty wg pochodzenia,
    # ten sam pomysł co pigułki formuły (patrz FormulaBuilder/WidgetCard)
    tab_id: int
    tab_name: str
    tab_color: str
    widget: WidgetOut
