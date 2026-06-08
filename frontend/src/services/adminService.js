import axios from "axios";

const API_URL = "http://localhost:8080/admin";

//  Attach JWT token automatically
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

//  GET USERS WITH PAGINATION
export const getAllUsers = async (page = 0, size = 5) => {
  const response = await axios.get(`${API_URL}/users`, {
    params: {
      page,   // backend page (0-based)
      size,   // number of users per page
    },
  });

  return response.data; 
  // IMPORTANT: this returns Page object (not array)
};

// ✅ UPDATE ROLE
export const updateUserRole = async (id, role) => {
  const response = await axios.put(
    `${API_URL}/users/${id}/role?role=${role}`
  );
  return response.data;
};

// ✅ DELETE USER
export const deleteUser = async (id) => {
  const response = await axios.delete(`${API_URL}/users/${id}`);
  return response.data;
};