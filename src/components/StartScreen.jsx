export default function StartScreen({ numberOfQuestions = 0, onClickStart }) {
  return (
    <div className="start-screen">
      <h1>Welcome To The React Quiz!</h1>
      <h3>{numberOfQuestions} questions to test your React Mastery</h3>
      <button onClick={onClickStart} className="btn">
        Let's Start!
      </button>
    </div>
  );
}
