import apiClient from '../../api/apiClient'

export const subscriptionService = {
  purchaseSubscription: async (data: any) => {
    try {
      const response = await apiClient.post('api/subscriptions/create/', data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },
  getPurchasedPlanById: async (id: any) => {
    try {
      const response = await apiClient.get(`api/subscriptions/${id}`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },
  getPurchasedHistory: async () => {
    try {
      const response = await apiClient.get(`api/subscriptions-history`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  getInvoice: async (id:string) => {
    try {
      const response = await apiClient.post(`api/subscriptions-history/`,{subscription_id:id})
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  }



}
