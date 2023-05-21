import axios from "axios";

const API_URL = "http://localhost:8000/api";

export const getAllComments = () => {
  return axios
    .get(`${API_URL}/comment`)
    .then((response) => {
      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error("Failed to retrieve comments");
      }
    })
    .catch((error) => {
      console.error(error);
      throw new Error("Failed to retrieve comments");
    });
};
