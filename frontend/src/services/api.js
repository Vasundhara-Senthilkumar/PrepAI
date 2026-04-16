import axios from "axios"
import { readStorageJson } from "../utils/storage"

const API = axios.create({ baseURL: "/api" })

API.interceptors.request.use((req) => {
  const user = readStorageJson("prepai_user", null)
  if (user?.token) req.headers.Authorization = `Bearer ${user.token}`
  return req
})

export const registerUser      = (data) => API.post("/auth/register", data)
export const loginUser         = (data) => API.post("/auth/login", data)
export const getProfile        = ()     => API.get("/auth/profile")
export const startInterview    = (data) => API.post("/interview/start", data)
export const parseResumeFile   = (form) => API.post("/interview/parse-resume", form, {
  headers: { "Content-Type": "multipart/form-data" },
})
export const getInterview      = (id)   => API.get(`/interview/${id}`)
export const getUserInterviews = ()     => API.get("/interview/all")
export const submitAnswer      = (data) => API.post("/feedback/submit", data)
