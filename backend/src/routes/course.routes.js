const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const { isAdmin } = require("../middleware/role.middleware");
const courseController = require("../controllers/course.controller");

router.post(
  "/",
  authMiddleware,
  isAdmin,
  courseController.createCourse
);

router.delete(
  "/:courseId",
  authMiddleware,
  isAdmin,
  courseController.deleteCourse
);

router.post(
  "/module",
  authMiddleware,
  isAdmin,
  courseController.createModule
);

module.exports = router;
