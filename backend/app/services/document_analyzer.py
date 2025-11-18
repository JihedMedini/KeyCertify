import re
from typing import Dict, List, Optional
from datetime import datetime
from app.core.config import settings

class DocumentAnalyzer:
    """Service for analyzing legal documents using extracted OCR text"""
    
    # Common legal document patterns
    LEGAL_PATTERNS = {
        "contract": [
            r"contrat",
            r"parties",
            r"objet",
            r"clauses?",
            r"signature",
            r"juridiction"
        ],
        "certificate": [
            r"certificat",
            r"attestation",
            r"délivré",
            r"établissement",
            r"référence"
        ],
        "identity": [
            r"identité",
            r"carte.*nationale",
            r"passeport",
            r"date.*naissance",
            r"lieu.*naissance"
        ],
        "invoice": [
            r"facture",
            r"montant",
            r"tva",
            r"numéro.*facture",
            r"échéance"
        ],
        "property_deed": [
            r"acte.*notarié",
            r"propriété",
            r"bien.*immobilier",
            r"surface",
            r"adresse"
        ]
    }
    
    # Critical clauses for contracts
    CONTRACT_ESSENTIALS = [
        "parties",
        "objet",
        "durée",
        "prix",
        "conditions",
        "résiliation",
        "juridiction"
    ]
    
    @staticmethod
    def classify_document(text: str) -> Dict:
        """Classify document type based on content"""
        text_lower = text.lower()
        scores = {}
        
        for doc_type, patterns in DocumentAnalyzer.LEGAL_PATTERNS.items():
            score = sum(1 for pattern in patterns if re.search(pattern, text_lower, re.IGNORECASE))
            scores[doc_type] = score
        
        max_score = max(scores.values()) if scores.values() else 0
        classified_type = max(scores, key=scores.get) if max_score > 0 else "unknown"
        
        confidence = min(max_score / 3, 1.0)  # Normalize confidence
        
        return {
            "type": classified_type,
            "confidence": round(confidence * 100, 2),
            "scores": scores
        }
    
    @staticmethod
    def extract_metadata(text: str) -> Dict:
        """Extract metadata from document text"""
        metadata = {
            "dates": [],
            "amounts": [],
            "entities": [],
            "references": []
        }
        
        # Extract dates (various formats)
        date_patterns = [
            r"\d{1,2}[/-]\d{1,2}[/-]\d{2,4}",
            r"\d{1,2}\s+(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)\s+\d{4}",
            r"\d{4}[/-]\d{1,2}[/-]\d{1,2}"
        ]
        for pattern in date_patterns:
            matches = re.findall(pattern, text, re.IGNORECASE)
            metadata["dates"].extend(matches)
        
        # Extract monetary amounts
        amount_pattern = r"(\d{1,3}(?:\s*\d{3})*(?:,\d{2})?)\s*(?:€|EUR|euros?)"
        amounts = re.findall(amount_pattern, text, re.IGNORECASE)
        metadata["amounts"] = list(set(amounts[:10]))  # Limit to 10 unique amounts
        
        # Extract references (alphanumeric codes)
        ref_pattern = r"\b[A-Z]{2,10}\d{4,}\b|\b\d{4,}[A-Z]{2,}\b"
        references = re.findall(ref_pattern, text)
        metadata["references"] = list(set(references[:10]))
        
        # Extract potential entity names (capitalized words sequences)
        entity_pattern = r"\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)+\b"
        entities = re.findall(entity_pattern, text)
        metadata["entities"] = list(set(entities[:15]))  # Limit to 15 unique entities
        
        return metadata
    
    @staticmethod
    def check_compliance(text: str, doc_type: str) -> Dict:
        """Check document compliance based on type"""
        text_lower = text.lower()
        issues = []
        warnings = []
        
        if doc_type == "contract":
            # Check for essential clauses
            missing_clauses = []
            for clause in DocumentAnalyzer.CONTRACT_ESSENTIALS:
                if not re.search(rf"\b{clause}\w*", text_lower, re.IGNORECASE):
                    missing_clauses.append(clause)
            
            if missing_clauses:
                issues.append({
                    "severity": "high",
                    "message": f"Clauses essentielles manquantes: {', '.join(missing_clauses)}"
                })
            
            # Check for signatures
            if not re.search(r"signature|signé", text_lower, re.IGNORECASE):
                warnings.append({
                    "severity": "medium",
                    "message": "Aucune mention de signature détectée"
                })
        
        # Check for dates
        if not re.search(r"\d{1,2}[/-]\d{1,2}[/-]\d{2,4}", text):
            warnings.append({
                "severity": "low",
                "message": "Aucune date claire détectée dans le document"
            })
        
        # Calculate compliance score
        total_checks = len(DocumentAnalyzer.CONTRACT_ESSENTIALS) if doc_type == "contract" else 5
        failed_checks = len(issues) + len(warnings)
        compliance_score = max(0, 100 - (failed_checks / total_checks * 100))
        
        return {
            "compliance_score": round(compliance_score, 2),
            "issues": issues,
            "warnings": warnings,
            "status": "compliant" if compliance_score >= 80 else "non_compliant"
        }
    
    @staticmethod
    def detect_anomalies(text: str, ocr_confidence: float) -> Dict:
        """Detect potential anomalies or fraud indicators"""
        anomalies = []
        risk_score = 0
        
        # Low OCR confidence might indicate tampering
        if ocr_confidence < 70:
            risk_score += 30
            anomalies.append({
                "type": "low_confidence",
                "severity": "medium",
                "message": f"Confiance OCR faible ({ocr_confidence}%) - Possible altération du document",
                "recommendation": "Vérification manuelle recommandée"
            })
        
        # Check for inconsistent formatting
        lines = text.split('\n')
        line_lengths = [len(line.strip()) for line in lines if line.strip()]
        if line_lengths:
            avg_length = sum(line_lengths) / len(line_lengths)
            std_dev = (sum((x - avg_length) ** 2 for x in line_lengths) / len(line_lengths)) ** 0.5
            
            if std_dev > avg_length * 0.5:
                risk_score += 10
                anomalies.append({
                    "type": "formatting_inconsistency",
                    "severity": "low",
                    "message": "Incohérences de formatage détectées",
                    "recommendation": "Vérifier l'intégrité du document"
                })
        
        # Check for suspicious patterns (multiple dates with same content)
        date_count = len(re.findall(r"\d{1,2}[/-]\d{1,2}[/-]\d{2,4}", text))
        if date_count > 10:
            risk_score += 15
            anomalies.append({
                "type": "date_anomaly",
                "severity": "low",
                "message": f"Nombre élevé de dates détectées ({date_count})",
                "recommendation": "Vérifier la cohérence des dates"
            })
        
        risk_level = "low" if risk_score < 30 else "medium" if risk_score < 60 else "high"
        
        return {
            "risk_score": min(risk_score, 100),
            "risk_level": risk_level,
            "anomalies": anomalies,
            "requires_review": risk_score >= 40
        }
    
    @staticmethod
    def analyze_document(ocr_result: Dict, text: str) -> Dict:
        """Perform comprehensive document analysis"""
        # Classify document
        classification = DocumentAnalyzer.classify_document(text)
        
        # Extract metadata
        metadata = DocumentAnalyzer.extract_metadata(text)
        
        # Check compliance
        compliance = DocumentAnalyzer.check_compliance(text, classification["type"])
        
        # Detect anomalies
        anomalies = DocumentAnalyzer.detect_anomalies(text, ocr_result.get("confidence", 0))
        
        return {
            "classification": classification,
            "metadata": metadata,
            "compliance": compliance,
            "anomalies": anomalies,
            "summary": {
                "word_count": ocr_result.get("word_count", 0),
                "page_count": ocr_result.get("page_count", 1),
                "ocr_confidence": ocr_result.get("confidence", 0),
                "analysis_date": datetime.utcnow().isoformat()
            }
        }

