const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    testId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Test",
      required: true,
    },

    questionText: {
      type: String,
      required: true,
    },

    imageUrl: {
      type: String,
    },

    options: {
      type: [
        {
          text: {
            type: String,
            required: true,
          },
        },
      ],
      validate: {
        validator: function (v) {
          return v.length === 4;
        },
        message: "Exactly 4 options are required",
      },
    },

    correctOptionIndex: {
      type: Number,
      required: true,
      min: 0,
      max: 3,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Question", questionSchema);
