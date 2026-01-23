const ScoreChart = ({ percentage }) => {
  return (
    <div className="bg-white p-4 rounded shadow">
      <p className="text-gray-700 font-medium">Score</p>
      <p className="text-3xl font-bold text-blue-600">
        {percentage}%
      </p>
    </div>
  );
};

export default ScoreChart;
