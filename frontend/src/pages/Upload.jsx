import { useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { Upload as UploadIcon, File, CheckCircle, AlertCircle, Loader } from 'lucide-react'
import { uploadDocument } from '../api/documents'

export default function Upload() {
  const navigate = useNavigate()
  const [uploadedFile, setUploadedFile] = useState(null)

  const uploadMutation = useMutation({
    mutationFn: uploadDocument,
    onSuccess: (data) => {
      setUploadedFile(data)
      setTimeout(() => {
        navigate(`/documents/${data.document_id}`)
      }, 2000)
    },
  })

  const onDrop = (acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      uploadMutation.mutate(acceptedFiles[0])
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.tiff'],
      'application/pdf': ['.pdf'],
    },
    maxSize: 10 * 1024 * 1024, // 10MB
    disabled: uploadMutation.isPending,
  })

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Upload Document</h1>
        <p className="mt-2 text-gray-600">
          Téléversez un document pour l'analyser avec OCR et IA
        </p>
      </div>

      {uploadMutation.isSuccess && uploadedFile ? (
        <div className="card">
          <div className="text-center py-12">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Document traité avec succès!
            </h2>
            <p className="text-gray-600 mb-4">
              Redirection vers les détails du document...
            </p>
            <div className="mt-6">
              <p className="text-sm text-gray-500">
                Confiance OCR: {uploadedFile.ocr?.confidence?.toFixed(1)}%
              </p>
              <p className="text-sm text-gray-500">
                Type: {uploadedFile.analysis?.classification?.type || 'N/A'}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="card">
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
              isDragActive
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
            } ${uploadMutation.isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <input {...getInputProps()} />
            {uploadMutation.isPending ? (
              <div>
                <Loader className="w-12 h-12 text-primary-600 mx-auto mb-4 animate-spin" />
                <p className="text-lg font-medium text-gray-900">
                  Traitement en cours...
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  OCR et analyse en cours, veuillez patienter
                </p>
              </div>
            ) : (
              <div>
                <UploadIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-lg font-medium text-gray-900 mb-2">
                  {isDragActive
                    ? 'Déposez le fichier ici'
                    : 'Glissez-déposez un fichier ou cliquez pour sélectionner'}
                </p>
                <p className="text-sm text-gray-500">
                  Formats acceptés: PDF, PNG, JPG, JPEG, TIFF (max 10MB)
                </p>
              </div>
            )}
          </div>

          {uploadMutation.isError && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
              <AlertCircle className="w-5 h-5 text-red-600 mr-3 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-800">
                  Erreur lors du traitement
                </p>
                <p className="text-sm text-red-600 mt-1">
                  {uploadMutation.error?.response?.data?.detail || 'Une erreur est survenue'}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Features */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <File className="w-8 h-8 text-primary-600 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">OCR Avancé</h3>
          <p className="text-sm text-gray-600">
            Extraction précise du texte avec reconnaissance multi-langues (FR/EN)
          </p>
        </div>
        <div className="card">
          <CheckCircle className="w-8 h-8 text-primary-600 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Analyse IA</h3>
          <p className="text-sm text-gray-600">
            Classification automatique et vérification de conformité
          </p>
        </div>
        <div className="card">
          <AlertCircle className="w-8 h-8 text-primary-600 mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Détection d'anomalies</h3>
          <p className="text-sm text-gray-600">
            Identification des risques et incohérences potentielles
          </p>
        </div>
      </div>
    </div>
  )
}

