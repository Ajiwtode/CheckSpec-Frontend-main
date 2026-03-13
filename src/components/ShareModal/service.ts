import apiClient from "@/api/apiClient";

export const generateShareUrls =async (payload) => { 
    return await apiClient.post('api/create-share/',payload)
}