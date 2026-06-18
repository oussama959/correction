import axios from "axios";

const API_URL = "http://localhost:4000/api";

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
    .post("http://127.0.0.1:5000/detect", { text })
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

// Not Found API's

export const getNotFound = async () => {
  const response = await axios.get(`${API_URL}/notfound`);
  return response.data.data;
};

export const deleteNotFound = async ({ id }) => {
  const response = await axios.delete(`${API_URL}/notfound/${id}`);
  return response.data;
};

// Conjugaison API's

export const getConjugaisonList = async () => {
  const response = await axios.get(`${API_URL}/conjugaison`);
  return response.data.data;
};

export const deleteConjugaison = async ({ lang, id }) => {
  const response = await axios.delete(`${API_URL}/conjugaison/${lang}/${id}`);
  return response.data;
};

export const createConjugaison = async ({ formData }) => {
  const response = await axios.post(
    `${API_URL}/conjugaison/${formData.lang}`,
    formData
  );
  return response.data;
};

export const updateConjugaison = async ({ formData, id }) => {
  console.log(formData);
  console.log(id);
  const response = await axios.put(
    `${API_URL}/conjugaison/${formData.lang}/${id}  `,
    formData
  );
  return response.data;
};

// Grammaire API's

export const getGrammaireList = async () => {
  const response = await axios.get(`${API_URL}/grammaire`);
  return response.data.data;
};

export const deleteGrammaire = async ({ lang, id }) => {
  const response = await axios.delete(`${API_URL}/grammaire/${lang}/${id}`);
  return response.data;
};

export const createGrammaire = async ({ formData }) => {
  const response = await axios.post(
    `${API_URL}/grammaire/${formData.lang}`,
    formData
  );
  return response.data;
};

export const updateGrammaire = async ({ formData, id }) => {
  console.log(formData);
  console.log(id);
  const response = await axios.put(
    `${API_URL}/grammaire/${formData.lang}/${id}  `,
    formData
  );
  return response.data;
};

// Orthogrape API's

export const getOrthographeList = async () => {
  const response = await axios.get(`${API_URL}/orthographe`);
  return response.data.data;
};

export const deleteOrthographe = async ({ lang, id }) => {
  const response = await axios.delete(`${API_URL}/orthographe/${lang}/${id}`);
  return response.data;
};

export const createOrthographe = async ({ formData }) => {
  const response = await axios.post(
    `${API_URL}/orthographe/${formData.lang}`,
    formData
  );
  return response.data;
};

export const updateOrthographe = async ({ formData, id }) => {
  const response = await axios.put(
    `${API_URL}/orthographe/${formData.lang}/${id}  `,
    formData
  );
  return response.data;
};

// Vocabulaire API's

export const getVocabulaireList = async () => {
  const response = await axios.get(`${API_URL}/vocabulaire`);
  return response.data.data;
};

export const deleteVocabulaire = async ({ lang, id }) => {
  const response = await axios.delete(`${API_URL}/vocabulaire/${lang}/${id}`);
  return response.data;
};

export const createVocabulaire = async ({ formData }) => {
  const response = await axios.post(
    `${API_URL}/vocabulaire/${formData.lang}`,
    formData
  );
  return response.data;
};

export const updateVocabulaire = async ({ formData, id }) => {
  const response = await axios.put(
    `${API_URL}/vocabulaire/${formData.lang}/${id}  `,
    formData
  );
  return response.data;
};

// Users API's

export const getUsersList = async () => {
  const response = await axios.get(`${API_URL}/users`);
  return response.data.data;
};

export const getAllUsers = async () => {
  const response = await axios.get(`${API_URL}/users/1/10`);
  console.log(response);
  return response.data.data;
};

export const deleteUser = async ({id }) => {
  const response = await axios.delete(`${API_URL}/users/${id}`);
  return response.data;
};

export const createUser = async ({ formData }) => {
  const response = await axios.post(
    `${API_URL}/users/${formData}`,
    formData
  );
  return response.data;
};

export const updateUser = async ({ formData, id }) => {
  const response = await axios.put(
    `${API_URL}/users/${formData}/${id}  `,
    formData
  );
  return response.data;
};

export const makeUserAdmin = async ({id }) => {
  const response = await axios.delete(`${API_URL}/users/${id}`);
  return response.data;
};
 

export const removeAdmin = async ({id }) => {
  const response = await axios.delete(`${API_URL}/users/${id}`);
  return response.data;
};




// Support API's

export const getAllComments = async () => {
  const response = await axios.get(`${API_URL}/support/comments`);
  return response.data;
};

export const createComment = async (commentData) => {
  return axios
    .post(`${API_URL}/support/comments`, commentData)
    .then((response) => {
      if (response.status === 200) {
        return response.data;
      } else {
        throw new Error("Failed to create comment");
      }
    })
    .catch((error) => {
      throw new Error("Failed to create comment");
    });
};
