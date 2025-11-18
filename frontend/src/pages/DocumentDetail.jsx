import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, FileText, Shield, AlertTriangle, CheckCircle, Calendar, Euro, Hash } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getDocument } from '../api/documents'

export default function DocumentDetail() {
  const { id } = useParams()

  // For demo, we'll create a mock document detail
  // In production, this would come from the API
  const { data: document, isLoading } = useQuery({
    queryKey: ['document', id],
    queryFn: () => getDocument(id),
  })

  // Mock data for demo (replace with actual API call)
  const mockDocument = {
    document_id: id,
    filename: 'document-example.pdf',
    ocr: {
      text: 'Exemple de texte extrait du document...',
      confidence: 92.5,
      word_count: 1500,
    },
    analysis: {
      classification: {
        type: 'contract',
        confidence: 85.0,
      },
      metadata: {
        dates: ['01/01/2024', '31/12/2024'],
        amounts: ['1 500,00 €', '3 000,00 €'],
        references: ['CONTRACT-2024-001'],
        entities: ['Société ABC', 'Monsieur Dupont'],
      },
      compliance: {
        compliance_score: 85.0,
        status: 'compliant',
        issues: [],
        warnings: [
          {
            severity: 'low',
            message: 'Vérifier la date de signature',
          },
        ],
      },
      anomalies: {
        risk_score: 15,
        risk_level: 'low',
        anomalies: [],
        requires_review: false,
      },
    },
  }

  const doc = document || mockDocument

  if (isLoading) {
    return (
      <div className="px-4 py-6 sm:px-0">
        <div className="card text-center py-12">
          <p className="text-gray-500">Chargement...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 py-6 sm:px-0">
      <Link
        to="/documents"
        className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Retour aux documents
      </Link>

      {/* Header */}
      <div className="card mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{doc.filename}</h1>
            <p className="text-gray-600">Document ID: {doc.document_id}</p>
          </div>
          <div className="text-right">
            <span
              className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                doc.analysis?.compliance?.status === 'compliant'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}
            >
              {doc.analysis?.compliance?.status === 'compliant' ? 'Conforme' : 'Non conforme'}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* OCR Results */}
          <div className="card">
            <div className="flex items-center mb-4">
              <FileText className="w-5 h-5 text-primary-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">Texte extrait (OCR)</h2>
            </div>
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-600">
                Confiance: <span className="font-semibold">{doc.ocr?.confidence?.toFixed(1)}%</span>
              </span>
              <span className="text-sm text-gray-600">
                Mots: <span className="font-semibold">{doc.ocr?.word_count || 0}</span>
              </span>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto">
              <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono">
                {doc.ocr?.text || 'Aucun texte extrait'}
              </pre>
            </div>
          </div>

          {/* Compliance */}
          <div className="card">
            <div className="flex items-center mb-4">
              <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
              <h2 className="text-xl font-semibold text-gray-900">Conformité</h2>
            </div>
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Score de conformité</span>
                <span className="text-2xl font-bold text-primary-600">
                  {doc.analysis?.compliance?.compliance_score?.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full"
                  style={{
                    width: `${doc.analysis?.compliance?.compliance_score || 0}%`,
                  }}
                ></div>
              </div>
            </div>
            {doc.analysis?.compliance?.warnings?.length > 0 && (
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Avertissements:</p>
                <ul className="space-y-2">
                  {doc.analysis.compliance.warnings.map((warning, idx) => (
                    <li key={idx} className="flex items-start text-sm">
                      <AlertTriangle className="w-4 h-4 text-yellow-600 mr-2 mt-0.5" />
                      <span className="text-gray-600">{warning.message}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Anomalies */}
          {doc.analysis?.anomalies && (
            <div className="card">
              <div className="flex items-center mb-4">
                <Shield className="w-5 h-5 text-red-600 mr-2" />
                <h2 className="text-xl font-semibold text-gray-900">Détection d'anomalies</h2>
              </div>
              <div className="mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Score de risque</span>
                  <span
                    className={`text-2xl font-bold ${
                      doc.analysis.anomalies.risk_level === 'high'
                        ? 'text-red-600'
                        : doc.analysis.anomalies.risk_level === 'medium'
                        ? 'text-yellow-600'
                        : 'text-green-600'
                    }`}
                  >
                    {doc.analysis.anomalies.risk_score}
                  </span>
                </div>
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full mt-2 ${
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
              {doc.analysis.anomalies.anomalies?.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Anomalies détectées:</p>
                  <ul className="space-y-2">
                    {doc.analysis.anomalies.anomalies.map((anomaly, idx) => (
                      <li key={idx} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm font-medium text-red-800">{anomaly.message}</p>
                        {anomaly.recommendation && (
                          <p className="text-xs text-red-600 mt-1">{anomaly.recommendation}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Classification */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Classification</h3>
            <div>
              <p className="text-sm text-gray-600 mb-1">Type de document</p>
              <p className="text-lg font-semibold text-gray-900 capitalize">
                {doc.analysis?.classification?.type || 'N/A'}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Confiance: {doc.analysis?.classification?.confidence?.toFixed(1)}%
              </p>
            </div>
          </div>

          {/* Metadata */}
          {doc.analysis?.metadata && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Métadonnées extraites</h3>
              <div className="space-y-4">
                {doc.analysis.metadata.dates?.length > 0 && (
                  <div>
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <Calendar className="w-4 h-4 mr-2" />
                      Dates
                    </div>
                    <ul className="space-y-1">
                      {doc.analysis.metadata.dates.slice(0, 5).map((date, idx) => (
                        <li key={idx} className="text-sm text-gray-900">{date}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {doc.analysis.metadata.amounts?.length > 0 && (
                  <div>
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <Euro className="w-4 h-4 mr-2" />
                      Montants
                    </div>
                    <ul className="space-y-1">
                      {doc.analysis.metadata.amounts.map((amount, idx) => (
                        <li key={idx} className="text-sm text-gray-900">{amount}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {doc.analysis.metadata.references?.length > 0 && (
                  <div>
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <Hash className="w-4 h-4 mr-2" />
                      Références
                    </div>
                    <ul className="space-y-1">
                      {doc.analysis.metadata.references.map((ref, idx) => (
                        <li key={idx} className="text-sm text-gray-900">{ref}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {doc.analysis.metadata.entities?.length > 0 && (
                  <div>
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <FileText className="w-4 h-4 mr-2" />
                      Entités
                    </div>
                    <ul className="space-y-1">
                      {doc.analysis.metadata.entities.slice(0, 5).map((entity, idx) => (
                        <li key={idx} className="text-sm text-gray-900">{entity}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

