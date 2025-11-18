import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { FileText, Search, Trash2, Eye } from 'lucide-react'
import { getDocuments, deleteDocument } from '../api/documents'
import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export default function Documents() {
  const [searchTerm, setSearchTerm] = useState('')
  const queryClient = useQueryClient()

  const { data: documentsData, isLoading } = useQuery({
    queryKey: ['documents'],
    queryFn: getDocuments,
  })

  const deleteMutation = useMutation({
    mutationFn: deleteDocument,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] })
    },
  })

  const documents = documentsData?.documents || []

  const filteredDocuments = documents.filter((doc) =>
    doc.filename?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleDelete = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce document?')) {
      deleteMutation.mutate(id)
    }
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Documents</h1>
        <p className="mt-2 text-gray-600">
          Gérez tous vos documents analysés
        </p>
      </div>

      {/* Search */}
      <div className="card mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Rechercher un document..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input pl-10"
          />
        </div>
      </div>

      {/* Documents List */}
      {isLoading ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">Chargement...</p>
        </div>
      ) : filteredDocuments.length === 0 ? (
        <div className="card text-center py-12">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 mb-4">
            {searchTerm ? 'Aucun document trouvé' : 'Aucun document pour le moment'}
          </p>
          {!searchTerm && (
            <Link to="/upload" className="btn btn-primary">
              Uploader un document
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredDocuments.map((doc) => (
            <div key={doc.document_id} className="card">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <FileText className="w-5 h-5 text-gray-400 mr-3" />
                    <h3 className="text-lg font-semibold text-gray-900">{doc.filename}</h3>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                    <div>
                      <p className="text-xs text-gray-500">Type</p>
                      <p className="text-sm font-medium text-gray-900">
                        {doc.analysis?.classification?.type || 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Statut</p>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          doc.analysis?.compliance?.status === 'compliant'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {doc.analysis?.compliance?.status === 'compliant'
                          ? 'Conforme'
                          : 'Non conforme'}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Confiance OCR</p>
                      <p className="text-sm font-medium text-gray-900">
                        {doc.ocr?.confidence?.toFixed(1) || 0}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Date</p>
                      <p className="text-sm font-medium text-gray-900">
                        {doc.upload_date
                          ? new Date(doc.upload_date).toLocaleDateString('fr-FR')
                          : 'N/A'}
                      </p>
                    </div>
                  </div>
                  {doc.analysis?.anomalies?.risk_level && (
                    <div className="mt-3">
                      <p className="text-xs text-gray-500">Niveau de risque</p>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          doc.analysis.anomalies.risk_level === 'high'
                            ? 'bg-red-100 text-red-800'
                            : doc.analysis.anomalies.risk_level === 'medium'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}
                      >
                        {doc.analysis.anomalies.risk_level === 'high'
                          ? 'Risque élevé'
                          : doc.analysis.anomalies.risk_level === 'medium'
                          ? 'Risque moyen'
                          : 'Risque faible'}
                      </span>
                    </div>
                  )}
                </div>
                <div className="ml-4 flex gap-2">
                  <Link
                    to={`/documents/${doc.document_id}`}
                    className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                    title="Voir détails"
                  >
                    <Eye className="w-5 h-5" />
                  </Link>
                  <button
                    onClick={() => handleDelete(doc.document_id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Supprimer"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

