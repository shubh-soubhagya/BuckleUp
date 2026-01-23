import API from "./axios";

export const createTest = (data) =>
  API.post("/test", data);

export const addQuestion = (formData) =>
  API.post("/test/question", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const getTest = (testId) =>
  API.get(`/student/test/${testId}`);

export const submitTest = (testId, answers) =>
  API.post(`/test/${testId}/submit`, { answers });
