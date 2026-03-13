import apiClient from '../../../../api/apiClient'

export const InspectionTypeService = {
  getInspectiontypes: async (params: { page: any; page_size: any, search:any }) => {
    try {
      const response = await apiClient.get('api/inspection-type/', { params })
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  addInspecionType: async (data: FormData) => {
    try {
      const response = await apiClient.post('api/inspection-type/', data, {
        headers: {
          'Content-Type': 'multipart/form-data' // ✅ important
        }
      })
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  getInspectionTypeById: async (id: any) => {
    try {
      const response = await apiClient.get(`api/inspection-type/${id}`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  updateInspecionType: async (id: any, data: FormData) => {
    try {
      const response = await apiClient.put(`api/inspection-type/${id}/`, data, {
        headers: {
          'Content-Type': 'multipart/form-data' // ✅ important
        }
      })
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },
  deleteInspectionType: async (id: any) => {
    try {
      const response = await apiClient.delete(`api/inspection-type/${id}`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  }
}
