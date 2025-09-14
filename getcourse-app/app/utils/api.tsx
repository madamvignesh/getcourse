"use client";

import axios from "axios";

// Axios instance
const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
});

// Attach token before each request
API.interceptors.request.use((req) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }
  }
  return req;
});

// Auth
export const login = (data: { email: string; password: string }) =>
  API.post("/login", data);

export const signup = (data: {
  username: string;
  password: string;
}) => API.post("/signup", data);

// Students
export const getStudents = () => API.get("/api/students", { headers: authHeader() });

// Courses
export const getCourses = () => API.get("/api/courses", { headers: authHeader() });
export const getAllCourses = () => API.get("/api/allcourses", { headers: authHeader() });
export const getStudentsCourses = () => API.get("/api/studentsCourses", { headers: authHeader() });

export const postCourse = (data: any) => API.post("/api/course", data, { headers: authHeader() });
export const updateCourse = (data: any) => API.put("/api/course", data, { headers: authHeader() });
export const deleteCourse = (id: string) => API.delete(`/api/course/${id}`, { headers: authHeader() });
export const postNewCourse = (data: any) => API.post("/api/newcourse", data, { headers: authHeader() });
export const deleteCourseList = (id: string) => API.delete(`/api/delcourse/${id}`, { headers: authHeader() });

function authHeader() {
  return { Authorization: `Bearer ${localStorage.getItem("token")}` };
}