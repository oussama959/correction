import axios from "axios";

const API_URL = "http://localhost:8000/api";

export const createComment = async (commentData) => {
  return axios
    .post(`${API_URL}/comment`, commentData)
    .then((response) => {
      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error("Failed to create comment");
      }
    })
    .catch((error) => {
      console.error(error);
      throw new Error("Failed to create comment");
    });
};

export const getConjugaison = async (formData) => {
  return axios
    .post(`${API_URL}/conjugaison/context/${formData.lang}`, formData)
    .then((response) => {
      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error("Failed to get conjugaison");
      }
    })
    .catch((error) => {
      console.error(error);
      throw new Error("Failed to get conjugaison");
    });
};

export const getGrammaire = async (formData) => {
  return axios
    .post(`${API_URL}/grammaire/context/${formData.lang}`, formData)
    .then((response) => {
      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error("Failed to get grammaire");
      }
    })
    .catch((error) => {
      console.error(error);
      throw new Error("Failed to get grammaire");
    });
};

export const getVocabulaire = async (formData) => {
  return axios
    .post(`${API_URL}/vocabulaire/context/${formData.lang}`, formData)
    .then((response) => {
      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error("Failed to get vocabulaire");
      }
    })
    .catch((error) => {
      console.error(error);
      throw new Error("Failed to get vocabulaire");
    });
};

export const getOrthographe = async (formData) => {
  return axios
    .post(`${API_URL}/orthographe/context/${formData.lang}`, formData)
    .then((response) => {
      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error("Failed to get orthographe");
      }
    })
    .catch((error) => {
      console.error(error);
      throw new Error("Failed to get orthographe");
    });
};

export const correct = async (text) => {
  return axios
    .post("https://detectapi.herokuapp.com/detect", { text })
    .then((response) => {
      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error("Failed to get correction");
      }
    })
    .catch((error) => {
      console.error(error);
      throw new Error("Failed to get correction");
    });
};
