import apiClient from "../../api/apiClient"


export const chatbotApi = (payload) => { 
    return apiClient.post('api/chatbot/',payload)
}
