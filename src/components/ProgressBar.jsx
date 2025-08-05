import { useEffect } from "react";

function ColorDefine(earnedPercentage) {
  if (earnedPercentage <= 25) {
    return "red";
  } else if (earnedPercentage > 25 && earnedPercentage <= 50) {
    return "goldenrod";
  } else if (earnedPercentage > 50 && earnedPercentage <= 75) {
    return "teal";
  } else {
    return "green";
  }
}

export default function ProgressBar({
  totalPoints,
  getPoints,
  totalQuestions,
  currentQuestion,
}) {
  const earnedPercentage = (getPoints / totalPoints) * 100;
  const color = ColorDefine(earnedPercentage);

  useEffect(() => {}, [getPoints]);

  return (
    <div className="progress-bar">
      <progress
        value={earnedPercentage}
        max={100}
        className="progress-element"
        style={{
          "--progress-color": color,
          borderRadius: "5px",
          width: "100%",
          height: "8px",
        }}
      ></progress>
      <div className="progress-bar_statistics">
        <p>
          Question <strong>{currentQuestion}</strong> / {totalQuestions}
        </p>
        <p>
          <strong>{getPoints}</strong> / {totalPoints} Points
        </p>
      </div>
    </div>
  );
}
