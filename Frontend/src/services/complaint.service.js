const API_URL = "http://localhost:5001/api/complaints";

export const getComplaints = async () => {
  const response = await fetch(API_URL);
  return response.json();
};

export const getComplaintById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  return response.json();
};

export const createComplaint = async (data) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
};

export const updateComplaint = async (id, data) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return response.json();
};

export const deleteComplaint = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  return response.json();
};
