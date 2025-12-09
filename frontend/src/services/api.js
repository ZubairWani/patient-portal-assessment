// frontend/src/services/api.js
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api/documents';

export const fetchDocuments = async () => {
    const response = await axios.get(API_BASE);
    return response.data;
};

export const uploadDocument = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return axios.post(`${API_BASE}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
};

export const deleteDocument = async (id) => {
    return axios.delete(`${API_BASE}/${id}`);
};

export const getDownloadUrl = (id) => {
    return `${API_BASE}/${id}`;
};