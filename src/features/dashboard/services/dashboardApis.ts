import apiClient from '../../../api/apiClient'

export const dashboardService = {
  getAnalytics: async (id: any) => {
    try {
      const response = await apiClient.get(`api/analytics`, {
        params: { id }
      })
      return response.data
    } catch (error) {
      throw error
    }
  }
}
