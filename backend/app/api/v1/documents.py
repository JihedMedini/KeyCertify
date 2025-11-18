from fastapi import APIRouter, UploadFile, File, HTTPException, Depends, status
from typing import List
import os
import uuid
from datetime import datetime
from pathlib import Path

from app.services.ocr_service import OCRService
from app.services.document_analyzer import DocumentAnalyzer
from app.core.config import settings
from app.core.security import decode_access_token

router = APIRouter()

# Simple user dependency (in production, use proper auth)
async def get_current_user(token: str = None):
    """Get current user from token (simplified for MVP)"""
    if not token:
        return {"id": "demo_user", "email": "demo@example.com"}
    decoded = decode_access_token(token)
    if not decoded:
        return {"id": "demo_user", "email": "demo@example.com"}
    return {"id": decoded.get("sub"), "email": decoded.get("email")}

def get_file_extension(filename: str) -> str:
    """Get file extension"""
    return Path(filename).suffix[1:].lower()

def validate_file(file: UploadFile) -> bool:
    """Validate uploaded file"""
    extension = get_file_extension(file.filename)
    allowed_exts = settings.allowed_extensions_list
    if extension not in allowed_exts:
        return False
    return True

@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
    user: dict = Depends(get_current_user)
):
    """Upload and process a document with OCR"""
    # Validate file
    if not validate_file(file):
        raise HTTPException(
            status_code=400,
            detail=f"File type not allowed. Allowed: {', '.join(settings.allowed_extensions_list)}"
        )
    
    # Generate unique filename
    file_id = str(uuid.uuid4())
    extension = get_file_extension(file.filename)
    file_path = os.path.join(settings.UPLOAD_DIR, f"{file_id}.{extension}")
    
    # Save file
    try:
        with open(file_path, "wb") as f:
            content = await file.read()
            if len(content) > settings.MAX_FILE_SIZE:
                raise HTTPException(status_code=400, detail="File too large")
            f.write(content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error saving file: {str(e)}")
    
    # Perform OCR
    try:
        ocr_result = OCRService.extract_text(file_path, extension)
    except Exception as e:
        # Clean up file on error
        if os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(status_code=500, detail=f"OCR processing failed: {str(e)}")
    
    # Analyze document
    try:
        analysis_result = DocumentAnalyzer.analyze_document(ocr_result, ocr_result["text"])
    except Exception as e:
        analysis_result = {"error": f"Analysis failed: {str(e)}"}
    
    # Return results
    return {
        "document_id": file_id,
        "filename": file.filename,
        "file_type": extension,
        "upload_date": datetime.utcnow().isoformat(),
        "user_id": user["id"],
        "ocr": {
            "text": ocr_result["text"],
            "confidence": ocr_result["confidence"],
            "word_count": ocr_result.get("word_count", 0)
        },
        "analysis": analysis_result,
        "status": "processed"
    }

@router.get("/{document_id}")
async def get_document(document_id: str, user: dict = Depends(get_current_user)):
    """Get document details"""
    # In production, fetch from database
    return {
        "document_id": document_id,
        "message": "Document retrieval - implement database lookup"
    }

@router.get("/")
async def list_documents(user: dict = Depends(get_current_user)):
    """List all documents for user"""
    # In production, fetch from database
    return {
        "documents": [],
        "total": 0,
        "message": "Document listing - implement database query"
    }

@router.delete("/{document_id}")
async def delete_document(document_id: str, user: dict = Depends(get_current_user)):
    """Delete a document"""
    # In production, delete from database and storage
    return {
        "document_id": document_id,
        "status": "deleted",
        "message": "Document deletion - implement database and file cleanup"
    }

