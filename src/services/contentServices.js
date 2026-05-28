import axios from 'axios';

const API_BASE_URL = 'https://TU-ID.mock.pstmn.io';

export const getNosotros = async () => {
  const response = await axios.get(`${API_BASE_URL}/nosotros`);
  return response.data;
};

export const getServicios = async () => {
  const response = await axios.get(`${API_BASE_URL}/servicios`);
  return response.data;
};

export const getFaq = async () => {
  const response = await axios.get(`${API_BASE_URL}/faq`);
  return response.data;
};