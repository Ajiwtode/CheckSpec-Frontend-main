import apiClient from '../../../api/apiClient'

export const UserService = {
  getUsers: async (
    params: {
      page: number
      page_size: any
      search: string
      account_type: string
      is_active: string
      created_date_from: string
      created_date_to: string
    },
    created_by: string
  ) => {
    try {
      const response = await apiClient.get('api/users/', {
        params: {
          created_by,
          ...params
        }
      })
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  getUsersForAction: async () => {
    try {
      const response = await apiClient.get(`api/action-user-list/`)
      return response.data
    } catch (error) {
      throw error || error
    }
  },

  createUserForEnterprise: async (data: any) => {
    try {
      const response = await apiClient.post('api/user-create-by-org/', data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  getUserDetailById: async (user_id: any) => {
    try {
      const response = await apiClient.get(`api/users/${user_id}/profile/`)
      return response.data
    } catch (error) {
      throw error || error
    }
  },

  updateUser: async (id: any, data: FormData) => {
    try {
      const response = await apiClient.put(`api/users/${id}/profile/`, data, {
        headers: {
          'Content-Type': 'multipart/form-data' // ✅ important
        }
      })
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  deleteUser: async (id: any) => {
    try {
      const response = await apiClient.delete(`api/users/${id}`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  }
}
