import os
from typing import Optional
from fastapi import Header, Query, HTTPException, status
from dotenv import load_dotenv

load_dotenv()

DEFAULT_ADMIN_KEY = "shop-by-shape-admin-secret-2026"
ADMIN_API_KEY = os.getenv("ADMIN_API_KEY", DEFAULT_ADMIN_KEY)

def verify_admin_key(
    x_admin_key: Optional[str] = Header(None, alias="X-Admin-Key"),
    authorization: Optional[str] = Header(None),
    admin_key: Optional[str] = Query(None, alias="admin_key"),
) -> bool:
    """
    Validates admin access against ADMIN_API_KEY.
    Accepts:
      - 'X-Admin-Key' header
      - 'Authorization: Bearer <key>' header
      - 'admin_key' query parameter (for direct browser file downloads)
    """
    expected_key = os.getenv("ADMIN_API_KEY", DEFAULT_ADMIN_KEY).strip()

    provided_key = None
    if x_admin_key:
        provided_key = x_admin_key.strip()
    elif authorization and authorization.lower().startswith("bearer "):
        provided_key = authorization[7:].strip()
    elif admin_key:
        provided_key = admin_key.strip()

    if not provided_key or provided_key != expected_key:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Unauthorized: Invalid or missing Admin API Key. Pass 'X-Admin-Key' header or '?admin_key=' query parameter.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return True
