import apiClient from '../../../api/apiClient'

export const AuthService = {

  refreshToken: async (refresh: any) => {
    try {
      const response = await apiClient.post('api/auth/refresh/', {refresh})
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  login: async (data: any) => {
    try {
      const response = await apiClient.post('api/auth/login/', data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  signUp: async (data: any) => {
    try {
      const response = await apiClient.post('api/auth/register/', data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  forgotPassword: async (data: any) => {
    try {
      const response = await apiClient.post('api/auth/forgot-password/', data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  resetPassword: async (data: any) => {
    try {
      const response = await apiClient.post('api/auth/reset-password/', data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  }
}


export const validateToken = async (token: string) => { 
  return await apiClient.get(`api/share/validate/${token}/`, )
}



