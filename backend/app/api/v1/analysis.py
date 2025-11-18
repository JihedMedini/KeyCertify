from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, Dict, Any

router = APIRouter()

class AnalysisRequest(BaseModel):
    text: str
    document_type: Optional[str] = None

@router.post("/classify")
async def classify_document(request: AnalysisRequest):
    """Classify document type"""
    from app.services.document_analyzer import DocumentAnalyzer
    
    classification = DocumentAnalyzer.classify_document(request.text)
    return classification

@router.post("/metadata")
async def extract_metadata(request: AnalysisRequest):
    """Extract metadata from document"""
    from app.services.document_analyzer import DocumentAnalyzer
    
    metadata = DocumentAnalyzer.extract_metadata(request.text)
    return metadata

@router.post("/compliance")
async def check_compliance(request: AnalysisRequest):
    """Check document compliance"""
    from app.services.document_analyzer import DocumentAnalyzer
    
    doc_type = request.document_type or "contract"
    compliance = DocumentAnalyzer.check_compliance(request.text, doc_type)
    return compliance

@router.post("/anomalies")
async def detect_anomalies(request: AnalysisRequest, ocr_confidence: float = 85.0):
    """Detect anomalies in document"""
    from app.services.document_analyzer import DocumentAnalyzer
    
    anomalies = DocumentAnalyzer.detect_anomalies(request.text, ocr_confidence)
    return anomalies

