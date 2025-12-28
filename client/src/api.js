const API_URL = "http://localhost:5000/api/documents";

export const uploadFile = (formData) =>
  fetch(API_URL, { method: "POST", body: formData });

export const getFiles = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const deleteFile = (id) =>
  fetch(`${API_URL}/${id}`, { method: "DELETE" });
