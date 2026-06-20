import axios from 'axios';

// Point to the deployed backend on Vercel
const API_BASE_URL = 'https://neural-scan.vercel.app'


export const api = axios.create({
  baseURL: API_BASE_URL,
});

export const analyzeResume = async (resume: File, jobDescription: string) => {
  const formData = new FormData();
  formData.append('resume', resume);
  formData.append('jobDescription', jobDescription);

  const response = await api.post('/analyze', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};
