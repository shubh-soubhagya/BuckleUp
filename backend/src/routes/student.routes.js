const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const { isStudent } = require("../middleware/role.middleware");
const studentController = require("../controllers/student.controller");

router.get(
  "/courses",
  authMiddleware,
  isStudent,
  studentController.getCourses
);

router.get(
  "/test/:testId",
  authMiddleware,
  isStudent,
  studentController.getTest
);

router.get(
  "/dashboard",
  authMiddleware,
  isStudent,
  studentController.getDashboard
);

module.exports = router;
