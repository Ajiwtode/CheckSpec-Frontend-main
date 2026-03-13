import apiClient from '../../../api/apiClient'

export const ActionService = {
  getActions: async (params: { page: any; page_size: any; search: any }) => {
    try {
      const response = await apiClient.get('api/actions/', { params })
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  createAction: async (data: any) => {
    try {
      const response = await apiClient.post(
        'api/actions/',
        data,
        {
          headers: data instanceof FormData
            ? { 'Content-Type': 'multipart/form-data' }
            : {}
        }
      )
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },  

  getActionDetailById: async (action_id: any) => {
    try {
      const response = await apiClient.get(`api/actions/${action_id}/`)
      return response.data
    } catch (error) {
      throw error || error
    }
  },

  updateAction: async (action_id: any, data: any) => {
    try {
      const response = await apiClient.put(`api/actions/${action_id}/`, data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  deleteAction: async (id: any) => {
    try {
      const response = await apiClient.delete(`api/actions/${id}`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  getActionDetailByIdPublic: async (action_id: any) => {
    try {
      const response = await apiClient.get(`api/actions/public/${action_id}/`)
      return response.data
    } catch (error) {
      throw error || error
    }
  },
}
