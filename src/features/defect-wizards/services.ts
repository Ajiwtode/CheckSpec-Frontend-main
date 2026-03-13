
import apiClient from "../../api/apiClient"


export const listDefectWizards = async (payload) => {
    try {
        const response = await apiClient.get("/api/defects/", { params: payload });
        return response.data; // return only the data
    } catch (error) {
        console.error("Error fetching defect wizards:", error);
        // Optionally, throw the error to be handled by the caller
        throw error;
    }
};

export const analyzeDefectWizards = async (payload) => {
    try {
        const response = await apiClient.post("/api/defects/", payload, {
            headers: {
                "Content-Type": "multipart/form-data", // Optional; browser sets boundary automatically
            },
        });
        return response.data; // return only the data
    } catch (error) {
        console.error("Error fetching defect wizards:", error);
        // Optionally, throw the error to be handled by the caller
        throw error;
    }
};

export const getDefectWizardById = async (id) => {
    try {
        const response = await apiClient.get(`/api/get-defetc-report/${id}`);
        return response.data; // return only the data
    } catch (error) {
        console.error("Error fetching defect wizards:", error);
        // Optionally, throw the error to be handled by the caller
        throw error;
    }
}


export const reEvaluateDefect = async (id,payload) => {
    return await apiClient.put(`/api/defects/${id}/`,payload)
}


export const generatedefectPDF = async (formData: FormData) => {
    try {
      const response = await apiClient.post(
        'api/generate-defect-pdf/',
        formData,
        {
            responseType: 'blob', // ✅ REQUIRED
            headers: {
            "Content-Type": "multipart/form-data",
            },
        }
    );

        return response;
    } catch (error: any) {
        throw error.response?.data || error;
    }
    }