import API from "./axios";

export const getAllStudentResults = () =>
  API.get("/admin/results");

export const allowTestRetake = (testId) =>
  API.put(`/admin/test/${testId}/allow-retake`);
