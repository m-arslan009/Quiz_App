export default function Finished({
  points,
  maxPossiblePoints,
  HighestScore,
  dispatch,
}) {
  const percentage = (points / maxPossiblePoints) * 100;

  let emoji;
  if (percentage === 100) emoji = "🥇";
  if (percentage >= 80 && percentage < 100) emoji = "🎉";
  if (percentage >= 50 && percentage < 80) emoji = "😊";
  if (percentage >= 0 && percentage < 50) emoji = "😔";
  if (percentage === 0) emoji = "🤦";

  return (
    <div className="result-container">
      <p className="result">
        <span>{emoji}</span> You scored <strong>{points}</strong> out of{" "}
        <strong>{maxPossiblePoints}</strong> ({Math.ceil(percentage)}%)
      </p>
      <p>{`Highest Score ${HighestScore}`}</p>
      <div
        style={{
          padding: "10px",
          borderRadius: "5px",
          width: "100%",
          textAlign: "right",
        }}
      >
        <button className="btn" onClick={() => dispatch({ type: "resetQuiz" })}>
          Restart Quiz
        </button>
      </div>
    </div>
  );
}
