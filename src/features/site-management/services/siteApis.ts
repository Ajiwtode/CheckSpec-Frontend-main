import apiClient from '../../../api/apiClient'

export const SiteService = {
  getSites: async (params: {
    page: number
    page_size: number
    search: any
  }) => {
    try {
      const response = await apiClient.get('api/sites/', { params })
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },
  createsite: async (data: any) => {
    try {
      const response = await apiClient.post('api/sites/', data)
      return response.data // normalized response
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  getsiteById: async (id: any) => {
    try {
      const response = await apiClient.get(`api/sites/${id}`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  updatesite: async (id: any | string, data: any) => {
    try {
      const response = await apiClient.put(`api/sites/${id}/`, data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },
  deletesite: async (id: any) => {
    try {
      const response = await apiClient.delete(`api/sites/${id}`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  }
}
