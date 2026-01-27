const Test = require("../models/Test");
const Question = require("../models/Question");
const Attempt = require("../models/Attempt");
const Result = require("../models/Result");
const calculateScore = require("../utils/scoreCalculator");
const sendResponse = require("../utils/response");

exports.createTest = async (req, res) => {
  try {
    const test = await Test.create(req.body);
    sendResponse(res, 201, true, "Test created", test);
  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};

// exports.addQuestion = async (req, res) => {
//   try {
//     const question = await Question.create({
//       testId: req.body.testId,
//       questionText: req.body.questionText,
//       imageUrl: req.file ? req.file.path : null,
//       options: req.body.options,
//       correctOptionIndex: req.body.correctOptionIndex,
//     });

//     sendResponse(res, 201, true, "Question added", question);
//   } catch (error) {
//     sendResponse(res, 500, false, error.message);
//   }
// };

exports.addQuestion = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);
    console.log("REQ FILE:", req.file);

    const { testId, questionText, correctOptionIndex } = req.body;

    if (!testId || !questionText || !req.body.options) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const options = JSON.parse(req.body.options);

    const question = await Question.create({
      testId,
      questionText,
      imageUrl: req.file ? req.file.path : null,
      options,
      correctOptionIndex: Number(correctOptionIndex),
    });

    return res.status(201).json({
      success: true,
      message: "Question added successfully",
      data: question,
    });
  } catch (err) {
    console.error("ADD QUESTION ERROR:", err);
    return res.status(500).json({ message: err.message });
  }
};


exports.submitTest = async (req, res) => {
  try {
    const { testId } = req.params;
    const { answers } = req.body;

    const existingAttempt = await Attempt.findOne({
      userId: req.user.id,
      testId,
    });

    const test = await Test.findById(testId);
    if (existingAttempt && !test.retakeAllowed) {
      return sendResponse(res, 403, false, "Retake not allowed");
    }

    const questions = await Question.find({ testId });

    const score = calculateScore(questions, answers);
    const percentage = (score / questions.length) * 100;

    await Attempt.create({
      userId: req.user.id,
      testId,
      answers,
    });

    const result = await Result.create({
      userId: req.user.id,
      testId,
      score,
      total: questions.length,
      percentage,
    });

    sendResponse(res, 200, true, "Test submitted", result);
  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};
