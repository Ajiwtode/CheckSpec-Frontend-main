import apiClient from '../../../api/apiClient'

export const reportService = {
  getReports: async (params: { page: number; page_size: number; search?: string }) => {
    try {
      const response = await apiClient.get('api/reports/', { params })
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  }
}
