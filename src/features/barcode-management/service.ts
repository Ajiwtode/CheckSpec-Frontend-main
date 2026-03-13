import apiClient from '../../api/apiClient'

export const ScanBarcode = async (payload) => {
    console.log("payload", payload)
    return await apiClient.post('api/process-barcode/', payload, {
        headers: {
            "Content-Type": "multipart/form-data", // Optional; browser sets boundary automatically
        },
    })
}


export const ListBarcode = async (payload) => {
    console.log("payload", payload)
    return await apiClient.get('api/products/', { params: payload })
}


export const deleteBarcode = async (id: any) => {
    return await apiClient.delete(`api/products/${id}/delete/`)
}

export const getProductDetails = async (id: string) => { 
    return await apiClient.get(`api/products/${id}`)
}