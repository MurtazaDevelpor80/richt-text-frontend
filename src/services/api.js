import axios from "axios"

const API = axios.create({
  baseURL: "http://localhost:5000/api"
})

export const generateAIDetails = (data) =>
  API.post("/ai/generate", data)

export const createProduct = (data) =>
  API.post("/products", data)

export const updateProduct = (id, data) =>
  API.put(`/products/${id}`, data)

export const savePolicy = (data) =>
  API.post("/policies", data)

export const getPolicies = () =>
  API.get("/policies")

export default API
