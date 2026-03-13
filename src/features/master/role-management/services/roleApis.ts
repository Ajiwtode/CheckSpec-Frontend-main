import apiClient from '../../../../api/apiClient'

export const RoleService = {
  getRoles: async (params: { page: any; page_size: any; search: any }) => {
    try {
      const response = await apiClient.get('api/roles/', { params })
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  getAdminRoles: async () => {
    try {
      const response = await apiClient.get('api/admin-roles/')
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  addRole: async (data: any) => {
    try {
      const response = await apiClient.post('api/roles/', data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  deleteRole: async (id: any) => {
    try {
      const response = await apiClient.delete(`api/roles/${id}`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  getRoleById: async (id: any) => {
    try {
      const response = await apiClient.get(`api/roles/${id}`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  updateRole: async (id: number | string, data: any) => {
    try {
      const response = await apiClient.put(`api/roles/${id}/`, data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  }
}
