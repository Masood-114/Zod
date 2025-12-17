import axios from "axios";

export const fetchUser = async () => {
  try {
    const response = await axios.get("https://fakestoreapi.com/users");
    const data = await response.data;
    return data;
  } catch (error) {
    throw new Error(error.response?.data || error.message);
  }
};

export const addUser = async (userData) => {
  const response = await axios.post(
    `https://fakestoreapi.com/users`,
    userData,
    {
      headers: { "Content-Type": "application/json" },
    }
  );
  const user = response.data;
  console.log(user);
  return user;
};
