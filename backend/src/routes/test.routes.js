const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const { isAdmin, isStudent } = require("../middleware/role.middleware");
const upload = require("../middleware/upload.middleware");
const testController = require("../controllers/test.controller");

router.post(
  "/",
  authMiddleware,
  isAdmin,
  testController.createTest
);

router.post(
  "/question",
  authMiddleware,
  isAdmin,
  upload.single("image"),
  testController.addQuestion
);

router.post(
  "/:testId/submit",
  authMiddleware,
  isStudent,
  testController.submitTest
);

module.exports = router;
