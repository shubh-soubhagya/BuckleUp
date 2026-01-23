import API from "./axios";

export const createCourse = (data) =>
  API.post("/course", data);

export const deleteCourse = (courseId) =>
  API.delete(`/course/${courseId}`);

export const createModule = (data) =>
  API.post("/course/module", data);

export const getCourses = () =>
  API.get("/student/courses");
