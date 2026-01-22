const Result = require("../models/Result");
const Test = require("../models/Test");
const sendResponse = require("../utils/response");

exports.getAllStudentResults = async (req, res) => {
  try {
    const results = await Result.find()
      .populate("userId", "name email")
      .populate("testId", "title");

    sendResponse(res, 200, true, "All student results", results);
  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};

exports.allowRetake = async (req, res) => {
  try {
    const { testId } = req.params;

    const test = await Test.findByIdAndUpdate(
      testId,
      { retakeAllowed: true },
      { new: true }
    );

    if (!test) {
      return sendResponse(res, 404, false, "Test not found");
    }

    sendResponse(res, 200, true, "Retake enabled", test);
  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};
