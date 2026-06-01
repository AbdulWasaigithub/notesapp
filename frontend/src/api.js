import axios from "axios";

const api = axios.create({ baseURL: "/api" });

export const getNotes = (search = "", tag = "") =>
  api.get("/notes", { params: { search, tag } }).then((r) => r.data);

export const getNote = (id) => api.get(`/notes/${id}`).then((r) => r.data);

export const createNote = (data) => api.post("/notes", data).then((r) => r.data);

export const updateNote = (id, data) =>
  api.put(`/notes/${id}`, data).then((r) => r.data);

export const deleteNote = (id) =>
  api.delete(`/notes/${id}`).then((r) => r.data);
