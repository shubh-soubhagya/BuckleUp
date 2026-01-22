const Course = require("../models/Course");
const Module = require("../models/Module");
const sendResponse = require("../utils/response");

exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create({
      title: req.body.title,
      description: req.body.description,
      createdBy: req.user.id,
    });

    sendResponse(res, 201, true, "Course created", course);
  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.courseId);
    await Module.deleteMany({ courseId: req.params.courseId });

    sendResponse(res, 200, true, "Course deleted");
  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};

exports.createModule = async (req, res) => {
  try {
    const module = await Module.create({
      title: req.body.title,
      courseId: req.body.courseId,
      parentModuleId: req.body.parentModuleId || null,
    });

    sendResponse(res, 201, true, "Module created", module);
  } catch (error) {
    sendResponse(res, 500, false, error.message);
  }
};
