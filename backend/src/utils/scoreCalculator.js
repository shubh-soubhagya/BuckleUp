const calculateScore = (questions, answers) => {
  let score = 0;

  questions.forEach((question, index) => {
    if (question.correctOptionIndex === answers[index]) {
      score += 1;
    }
  });

  return score;
};

module.exports = calculateScore;
