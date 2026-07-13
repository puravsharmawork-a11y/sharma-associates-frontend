import apiClient from './apiClient';

// Uploads a single image file to the backend (which stores it on Cloudinary)
// and returns { url, publicId }.
export const uploadImage = (file) => {
  const formData = new FormData();
  formData.append('image', file);
  return apiClient
    .post('/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
    .then((res) => res.data);
};
