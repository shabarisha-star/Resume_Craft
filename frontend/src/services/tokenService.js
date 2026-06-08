import { jwtDecode } from "jwt-decode";

export const getToken = () => {
  return localStorage.getItem("token");
};

export const getDecodedToken = () => {
  const token = getToken();

  if (!token) return null;

  try {
    return jwtDecode(token);
  } catch (error) {
    console.log("Invalid token", error);
    return null;
  }
};

export const getUserRole = () => {
  const decoded = getDecodedToken();
  return decoded?.role || null;
};

export const getUserEmail = () => {
  const decoded = getDecodedToken();
  return decoded?.sub || "";
};

export const getUserName = () => {
  const email = getUserEmail();

  if (!email) return "User";

  return email.split("@")[0];
};

export const getUserInitial = () => {
  const name = getUserName();
  return name.charAt(0).toUpperCase();
};

export const isAdmin = () => {
  return getUserRole() === "ADMIN";
};

export const isUser = () => {
  return getUserRole() === "USER";
};