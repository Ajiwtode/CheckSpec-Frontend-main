import apiClient from '../../../../api/apiClient'

export const PlanService = {
  getPlans: async (params: { page: number; page_size: number,search:string }) => {
    try {
      const response = await apiClient.get('api/plans/', { params })
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  addPlan: async (data: any) => {
    try {
      const response = await apiClient.post('api/plans/', data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  getPlanById: async (id: any) => {
    try {
      const response = await apiClient.get(`api/plans/${id}`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  updatePlan: async (id: number | string, data: any) => {
    try {
      const response = await apiClient.put(`api/plans/${id}/`, data);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  }, 

  deletePlan: async (id: any) => {
    try {
      const response = await apiClient.delete(`api/plans/${id}`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },
}
