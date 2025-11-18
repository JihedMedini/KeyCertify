import { useQuery } from '@tanstack/react-query'
import { FileText, Upload, Shield, AlertTriangle, TrendingUp, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getDocuments } from '../api/documents'

export default function Dashboard() {
  const { data: documentsData, isLoading } = useQuery({
    queryKey: ['documents'],
    queryFn: getDocuments,
  })

  const documents = documentsData?.documents || []

  // Calculate statistics
  const stats = {
    total: documents.length,
    compliant: documents.filter((d) => d.analysis?.compliance?.status === 'compliant').length,
    nonCompliant: documents.filter((d) => d.analysis?.compliance?.status === 'non_compliant').length,
    highRisk: documents.filter((d) => d.analysis?.anomalies?.risk_level === 'high').length,
  }

  const statCards = [
    {
      title: 'Total Documents',
      value: stats.total,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Compliant',
      value: stats.compliant,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Non-Compliant',
      value: stats.nonCompliant,
      icon: AlertTriangle,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
    },
    {
      title: 'High Risk',
      value: stats.highRisk,
      icon: Shield,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
  ]

  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Vue d'ensemble de vos documents et analyses
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.title} className="card">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="card mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Actions rapides</h2>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/upload"
            className="btn btn-primary inline-flex items-center"
          >
            <Upload className="w-4 h-4 mr-2" />
            Nouveau document
          </Link>
          <Link
            to="/documents"
            className="btn btn-secondary inline-flex items-center"
          >
            <FileText className="w-4 h-4 mr-2" />
            Voir tous les documents
          </Link>
        </div>
      </div>

      {/* Recent Documents */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Documents récents</h2>
        {isLoading ? (
          <p className="text-gray-500">Chargement...</p>
        ) : documents.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">Aucun document pour le moment</p>
            <Link to="/upload" className="btn btn-primary">
              Commencer par uploader un document
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nom
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Confiance OCR
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {documents.slice(0, 5).map((doc) => (
                  <tr key={doc.document_id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {doc.filename}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {doc.analysis?.classification?.type || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          doc.analysis?.compliance?.status === 'compliant'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {doc.analysis?.compliance?.status === 'compliant'
                          ? 'Conforme'
                          : 'Non conforme'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {doc.ocr?.confidence?.toFixed(1) || 0}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Link
                        to={`/documents/${doc.document_id}`}
                        className="text-primary-600 hover:text-primary-900"
                      >
                        Voir
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

