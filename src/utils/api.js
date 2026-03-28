// src/utils/api.js

const BASE_URL = "http://127.0.0.1:8000";
console.log("TOKEN:", localStorage.getItem("token"));

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

const handleResponse = async (response) => {
  const text = await response.text();
  let data = null;

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { detail: text };
    }
  }

  if (!response.ok) {
    throw new Error(data?.detail || "Something went wrong");
  }

  return data;
};

/* ---------------- AUTH ---------------- */

export const signupUser = async (data) => {
  const response = await fetch(`${BASE_URL}/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
};

export const loginUser = async (data) => {
  const formData = new URLSearchParams();
  formData.append("username", data.email);
  formData.append("password", data.password);

  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formData,
  });

  return handleResponse(response);
};

/* ---------------- PROTECTED EXAMPLE ---------------- */

export const getProfile = async () => {
  const response = await fetch(`${BASE_URL}/auth/me`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  return handleResponse(response);
};
/* ---------------- URL BUILDER ---------------- */

export const buildAssetUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${BASE_URL}${path}`;
};

/* ---------------- MOVIES ---------------- */

export const getMovies = async () => {
  const response = await fetch(`${BASE_URL}/movies/`, {
    method: "GET",
    headers: getAuthHeaders(), // includes JWT
  });

  return handleResponse(response);
  
};