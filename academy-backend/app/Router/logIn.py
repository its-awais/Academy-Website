from fastapi import APIRouter, Depends, Request, Response
from sqlalchemy.ext.asyncio import AsyncSession
from app.Schema.Auth import LoginRequest, MeResponse
from app.core.cookies import set_auth_cookies
from app.core.permissions import permissions_for
from app.database import get_async_session
from app.dependencies.csrf import verify_origin
from app.services import auth_service

router = APIRouter(prefix="/auth", tags=["Auth"])


@router.post("/login", response_model=MeResponse)
async def login(data: LoginRequest, request: Request, response: Response, db: AsyncSession = Depends(get_async_session)):
    verify_origin(request)
    user, access, refresh, csrf = await auth_service.login(db, data.email, data.password, request.state.request_id)
    set_auth_cookies(response, access, refresh, csrf)
    return MeResponse(user=user, permissions=permissions_for(user.role))
