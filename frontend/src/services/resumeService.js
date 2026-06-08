import axios from "axios";

const API_URL = "http://localhost:8080/resume";

// attach JWT
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// SAVE RESUME
export const saveResume = async (data) => {
  const response = await axios.post(API_URL, data);
  return response.data;
};

// GET MY RESUMES
export const getMyResumes = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const getResumeById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const deleteResume = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};