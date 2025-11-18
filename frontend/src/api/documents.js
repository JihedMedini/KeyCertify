import client from './client'

export const uploadDocument = async (file) => {
  const formData = new FormData()
  formData.append('file', file)
  
  const response = await client.post('/api/v1/documents/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })
  return response.data
}

export const getDocuments = async () => {
  const response = await client.get('/api/v1/documents/')
  return response.data
}

export const getDocument = async (id) => {
  const response = await client.get(`/api/v1/documents/${id}`)
  return response.data
}

export const deleteDocument = async (id) => {
  const response = await client.delete(`/api/v1/documents/${id}`)
  return response.data
}

export const shareDocument = async (documentId, recipientEmail, permission = 'read') => {
  const response = await client.post('/api/v1/sharing/share', {
    document_id: documentId,
    recipient_email: recipientEmail,
    permission,
  })
  return response.data
}

export const getAuditLog = async (documentId) => {
  const response = await client.get(`/api/v1/sharing/audit/${documentId}`)
  return response.data
}

