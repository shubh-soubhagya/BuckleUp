const Course = require("../models/Course");
const Test = require("../models/Test");
const Result = require("../models/Result");
const Question = require("../models/Question");
const sendResponse = require("../utils/response");

exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    sendResponse(res, 200, true, "Courses fetched", courses);
  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};

exports.getTest = async (req, res) => {
  try {
    const questions = await Question.find({ testId: req.params.testId })
      .select("-correctOptionIndex");

    sendResponse(res, 200, true, "Test fetched", questions);
  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};

exports.getDashboard = async (req, res) => {
  try {
    const results = await Result.find({ userId: req.user.id })
      .populate("testId", "title");

    sendResponse(res, 200, true, "Dashboard data", results);
  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};
