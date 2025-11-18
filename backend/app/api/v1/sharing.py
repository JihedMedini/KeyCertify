from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime
import uuid

router = APIRouter()

# Demo sharing records (in production, use database)
sharing_records = {}

class ShareRequest(BaseModel):
    document_id: str
    recipient_email: EmailStr
    permission: str = "read"  # read, comment, edit
    expires_at: Optional[str] = None

class ShareResponse(BaseModel):
    share_id: str
    document_id: str
    recipient_email: str
    permission: str
    created_at: str
    expires_at: Optional[str] = None

@router.post("/share", response_model=ShareResponse)
async def share_document(share_request: ShareRequest, user: dict = Depends(lambda: {"id": "demo_user"})):
    """Share a document with another user"""
    share_id = str(uuid.uuid4())
    
    share_record = {
        "share_id": share_id,
        "document_id": share_request.document_id,
        "owner_id": user["id"],
        "recipient_email": share_request.recipient_email,
        "permission": share_request.permission,
        "created_at": datetime.utcnow().isoformat(),
        "expires_at": share_request.expires_at,
        "access_log": []
    }
    
    sharing_records[share_id] = share_record
    
    return ShareResponse(
        share_id=share_id,
        document_id=share_request.document_id,
        recipient_email=share_request.recipient_email,
        permission=share_request.permission,
        created_at=share_record["created_at"],
        expires_at=share_record["expires_at"]
    )

@router.get("/shares/{document_id}")
async def get_document_shares(document_id: str, user: dict = Depends(lambda: {"id": "demo_user"})):
    """Get all shares for a document"""
    document_shares = [
        share for share in sharing_records.values()
        if share["document_id"] == document_id and share["owner_id"] == user["id"]
    ]
    
    return {
        "document_id": document_id,
        "shares": document_shares,
        "total": len(document_shares)
    }

@router.get("/audit/{document_id}")
async def get_audit_log(document_id: str, user: dict = Depends(lambda: {"id": "demo_user"})):
    """Get audit log for a document"""
    # In production, fetch from database
    return {
        "document_id": document_id,
        "audit_log": [
            {
                "action": "upload",
                "user": user["id"],
                "timestamp": datetime.utcnow().isoformat()
            },
            {
                "action": "view",
                "user": user["id"],
                "timestamp": datetime.utcnow().isoformat()
            }
        ],
        "message": "Audit logging - implement database tracking"
    }

@router.delete("/share/{share_id}")
async def revoke_share(share_id: str, user: dict = Depends(lambda: {"id": "demo_user"})):
    """Revoke document sharing"""
    if share_id not in sharing_records:
        raise HTTPException(status_code=404, detail="Share not found")
    
    share = sharing_records[share_id]
    if share["owner_id"] != user["id"]:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    del sharing_records[share_id]
    
    return {
        "share_id": share_id,
        "status": "revoked"
    }

