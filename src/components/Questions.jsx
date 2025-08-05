import Options from "./Options";

export default function Questions({
  question,
  dispatch,
  answer,
  currentInd,
  totalQuestions,
  children,
}) {
  return (
    <div className="question-div">
      <h3>{question.question}</h3>
      <Options question={question} answer={answer} dispatch={dispatch} />
      <div className="timer-div">
        {children}
        {answer !== null && (
          <>
            {currentInd < totalQuestions - 1 ? (
              <button
                className="btn"
                onClick={() => dispatch({ type: "nextQuestion" })}
              >
                Next Question
              </button>
            ) : (
              <button
                className="btn"
                onClick={() => dispatch({ type: "finishQuiz" })}
              >
                Finish Quiz
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
