const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");
const { isAdmin } = require("../middleware/role.middleware");
const adminController = require("../controllers/admin.controller");

router.get(
  "/results",
  authMiddleware,
  isAdmin,
  adminController.getAllStudentResults
);

router.put(
  "/test/:testId/allow-retake",
  authMiddleware,
  isAdmin,
  adminController.allowRetake
);

router.delete(
  "/module/:moduleId",
  authMiddleware,
  isAdmin,
  adminController.deleteModule
);


module.exports = router;
