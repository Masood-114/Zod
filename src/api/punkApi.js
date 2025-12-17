import axios from "axios";

export const fetchData = async () => {
  try {
    const response = await axios.get(`https://fakestoreapi.com/products`);
    const data = await response.data;
    return data;
  } catch (error) {
    throw new Error(error.response?.data || error.message);
  }
};

