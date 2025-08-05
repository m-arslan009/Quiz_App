export default function Options({ question, dispatch, answer }) {
  return (
    <div className="option-div">
      {question.options.map((option, index) => (
        <button
          className={`option ${index === answer ? "answer" : ""} ${
            answer === null
              ? ""
              : index === question.correctOption
              ? "correct"
              : "wrong_answer"
          }`}
          key={option}
          onClick={() => dispatch({ type: "selectAnswer", payload: index })}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
