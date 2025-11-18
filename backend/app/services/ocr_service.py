import pytesseract
from PIL import Image
import cv2
import numpy as np
from typing import Dict, List, Optional
import pdf2image
from io import BytesIO
import os
from app.core.config import settings

# Configure Tesseract path if provided
if settings.TESSERACT_CMD_PATH:
    pytesseract.pytesseract.tesseract_cmd = settings.TESSERACT_CMD_PATH

# Configure Poppler path if provided
if settings.POPPLER_PATH:
    os.environ['PATH'] = settings.POPPLER_PATH + os.pathsep + os.environ.get('PATH', '')

class OCRService:
    """Service for OCR text extraction from documents"""
    
    @staticmethod
    def preprocess_image(image: np.ndarray) -> np.ndarray:
        """Preprocess image to improve OCR accuracy"""
        # Convert to grayscale
        if len(image.shape) == 3:
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        else:
            gray = image
        
        # Apply denoising
        denoised = cv2.fastNlMeansDenoising(gray, None, 10, 7, 21)
        
        # Apply thresholding
        _, thresh = cv2.threshold(denoised, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
        
        # Apply morphological operations
        kernel = np.ones((1, 1), np.uint8)
        processed = cv2.morphologyEx(thresh, cv2.MORPH_CLOSE, kernel)
        
        return processed
    
    @staticmethod
    def extract_text_from_image(image_path: str) -> Dict:
        """Extract text from an image file"""
        try:
            # Load image
            image = cv2.imread(image_path)
            if image is None:
                raise ValueError("Could not load image")
            
            # Preprocess
            processed_image = OCRService.preprocess_image(image)
            
            # Extract text with detailed data
            data = pytesseract.image_to_data(
                processed_image, 
                lang=settings.OCR_LANGUAGES,
                output_type=pytesseract.Output.DICT
            )
            
            # Extract text
            text = pytesseract.image_to_string(
                processed_image,
                lang=settings.OCR_LANGUAGES
            )
            
            # Extract bounding boxes
            boxes = pytesseract.image_to_boxes(
                processed_image,
                lang=settings.OCR_LANGUAGES
            )
            
            # Calculate confidence
            confidences = [int(conf) for conf in data['conf'] if int(conf) > 0]
            avg_confidence = sum(confidences) / len(confidences) if confidences else 0
            
            return {
                "text": text.strip(),
                "confidence": round(avg_confidence, 2),
                "word_count": len(text.split()),
                "data": data,
                "boxes": boxes
            }
        except Exception as e:
            raise Exception(f"OCR extraction failed: {str(e)}")
    
    @staticmethod
    def extract_text_from_pdf(pdf_path: str) -> Dict:
        """Extract text from a PDF file"""
        try:
            # Convert PDF to images
            images = pdf2image.convert_from_path(pdf_path)
            
            all_text = []
            all_confidences = []
            total_words = 0
            
            for i, image in enumerate(images):
                # Save temporary image
                temp_path = f"{pdf_path}_temp_{i}.png"
                image.save(temp_path, "PNG")
                
                # Extract text from image
                result = OCRService.extract_text_from_image(temp_path)
                
                all_text.append(result["text"])
                all_confidences.append(result["confidence"])
                total_words += result["word_count"]
                
                # Clean up temp file
                os.remove(temp_path)
            
            combined_text = "\n\n--- Page Break ---\n\n".join(all_text)
            avg_confidence = sum(all_confidences) / len(all_confidences) if all_confidences else 0
            
            return {
                "text": combined_text,
                "confidence": round(avg_confidence, 2),
                "word_count": total_words,
                "page_count": len(images)
            }
        except pdf2image.exceptions.PDFInfoNotInstalledError:
            error_msg = (
                "Poppler is not installed. Please install it:\n"
                "Windows: Download from https://github.com/oschwartz10612/poppler-windows/releases/\n"
                "Extract and add the 'Library/bin' folder to your PATH environment variable.\n"
                "Or set POPPLER_PATH environment variable to the poppler bin directory."
            )
            raise Exception(f"PDF OCR extraction failed: {error_msg}")
        except pdf2image.exceptions.PDFPageCountError:
            error_msg = (
                "Unable to get PDF page count. Is poppler installed and in PATH?\n"
                "Windows: Download poppler from https://github.com/oschwartz10612/poppler-windows/releases/\n"
                "Extract and add the 'Library/bin' folder to your PATH."
            )
            raise Exception(f"PDF OCR extraction failed: {error_msg}")
        except Exception as e:
            error_str = str(e)
            if "poppler" in error_str.lower() or "pdfinfo" in error_str.lower():
                error_msg = (
                    f"{error_str}\n\n"
                    "Poppler is required for PDF processing. Installation instructions:\n"
                    "Windows: Download from https://github.com/oschwartz10612/poppler-windows/releases/\n"
                    "Extract and add the 'Library/bin' folder to your PATH environment variable."
                )
                raise Exception(f"PDF OCR extraction failed: {error_msg}")
            raise Exception(f"PDF OCR extraction failed: {error_str}")
    
    @staticmethod
    def extract_text(file_path: str, file_type: str) -> Dict:
        """Extract text from file based on type"""
        if file_type.lower() == "pdf":
            return OCRService.extract_text_from_pdf(file_path)
        else:
            return OCRService.extract_text_from_image(file_path)

