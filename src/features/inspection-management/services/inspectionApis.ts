import apiClient from '../../../api/apiClient'

export const InspectionService = {
  getInspections: async (params: {
    page: any
    page_size: any
    search: any
    inspector: any
    status: any
    inspection_date_from: any
    inspection_date_to: any
  }) => {
    try {
      const response = await apiClient.get('api/inspection/', { params })
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  createInspection: async (data: any) => {
    try {
      const response = await apiClient.post('api/inspection/', data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  getInspectionDetailById: async (user_id: any) => {
    try {
      const response = await apiClient.get(`api/inspection/${user_id}/`)
      return response.data
    } catch (error) {
      throw error || error
    }
  },

  updateInspection: async (inspection_id: any, data: any) => {
    try {
      const response = await apiClient.put(
        `api/inspection/${inspection_id}/`,
        data
      )
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  deleteInspection: async (id: any) => {
    try {
      const response = await apiClient.delete(`api/inspection/${id}`)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  createInspectionWithSite: async (data: any) => {
    try {
      const response = await apiClient.post('api/createSiteInspection/', data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  startInspection: async (data: any) => {
    try {
      const response = await apiClient.post('api/inspection-submissions/', data)
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  getStartedInspection: async (data: any) => {
    try {
      const response = await apiClient.get(
        `api/inspection-submissions/?inspection_id=${data.inspectionId}&template_id=${data?.templateId}&is_latest=${data?.is_latest}`
      )
      return response.data
    } catch (error: any) {
      throw error.response?.data || error
    }
  },

  getInspectionReportDetailById: async (inspection_id: any) => {
    try {
      const response = await apiClient.get(
        `api/inspection-report/${inspection_id}/`
      )
      return response.data
    } catch (error) {
      throw error || error
    }
  },

  getInspectionFormattedReportData: async (inspection_id: any) => {
    try {
      const response = await apiClient.get(
        `api/formatted-report-data/${inspection_id}/`
      )
      return response.data
    } catch (error) {
      throw error || error
    }
  },

    generatePDF: async (formData: FormData) => {
      try {
        const response = await apiClient.post(
          'api/generate-pdf/',
          formData,
          {
            headers: formData instanceof FormData
              ? { 'Content-Type': 'multipart/form-data' }
              : {}
          }
        );
        return response;
      } catch (error: any) {
        throw error.response?.data || error;
      }
    },  

  generateDOCX: async (data: any) => {
    return apiClient.post('api/generate-docx/', data, {
      responseType: "arraybuffer",
    });
  }
  
}
