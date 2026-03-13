import apiClient from '../../../api/apiClient'

export const TemplateService = {
  getTemplates: async (params: { page: number; page_size: number; search:string }) => {
    try {
      const response = await apiClient.get('api/templates/', { params })
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },
  createTemplate: async (data: any) => {
    try {
      const response = await apiClient.post('api/templates/', data)
      return response.data // normalized response
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  getTemplateById: async (id: any) => {
    try {
      const response = await apiClient.get(`api/templates/${id}`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  updateTemplate: async (id: any | string, data: any) => {
    try {
      const response = await apiClient.put(`api/templates/${id}/`, data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },
  deleteTemplate: async (id: any) => {
    try {
      const response = await apiClient.delete(`api/templates/${id}`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },
  cloneTemplate: async (id: string) => {
    try {
      const response = await apiClient.post(`api/templates/${id}/clone/`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  }

}
