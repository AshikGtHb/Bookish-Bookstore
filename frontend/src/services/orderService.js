import axios from "axios";

const API_URL = "http://localhost:5001/api/orders";

export const createOrder = async (order) => {
  return axios.post(`${API_URL}/create`, order);
};

export const getOrders = async (userId) => {
  return axios.get(`${API_URL}/${userId}`);
};
