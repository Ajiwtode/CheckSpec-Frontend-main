import apiClient from '@/api/apiClient'

export const UserActivityService = {
  getUserActvity: async (params: {
    page: number
    page_size: number
    search: string
  }) => {
    try {
      const response = await apiClient.get('api/login-attempts/', { params })
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  }
}
