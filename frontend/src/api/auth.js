import client from './client'

export const login = async (email, password) => {
  const formData = new FormData()
  formData.append('username', email)
  formData.append('password', password)
  
  const response = await client.post('/api/v1/auth/login', formData, {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  })
  return response.data
}

export const register = async (email, password, name) => {
  const response = await client.post('/api/v1/auth/register', {
    email,
    password,
    name,
  })
  return response.data
}

export const getCurrentUser = async () => {
  const response = await client.get('/api/v1/auth/me')
  return response.data
}

