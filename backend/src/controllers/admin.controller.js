const Module = require("../models/Module");
const Test = require("../models/Test");
const Question = require("../models/Question");
const Attempt = require("../models/Attempt");
const Result = require("../models/Result");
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

exports.deleteModule = async (req, res) => {
  try {
    const { moduleId } = req.params;

    // find module
    const module = await Module.findById(moduleId);
    if (!module) {
      return sendResponse(res, 404, false, "Module not found");
    }

    // find sub-modules
    const subModules = await Module.find({
      parentModuleId: moduleId,
    });

    const moduleIds = [
      moduleId,
      ...subModules.map((m) => m._id),
    ];

    // find tests
    const tests = await Test.find({
      moduleId: { $in: moduleIds },
    });

    const testIds = tests.map((t) => t._id);

    // cascade delete
    await Question.deleteMany({ testId: { $in: testIds } });
    await Attempt.deleteMany({ testId: { $in: testIds } });
    await Result.deleteMany({ testId: { $in: testIds } });
    await Test.deleteMany({ moduleId: { $in: moduleIds } });
    await Module.deleteMany({ _id: { $in: moduleIds } });

    sendResponse(res, 200, true, "Module deleted successfully");
  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};
