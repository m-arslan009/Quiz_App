import "../App.css";
import { useEffect, useReducer, useState } from "react";
import Header from "./Header";
import Loading from "./Loading";
import Error from "./Error";
import StartScreen from "./StartScreen";
import Questions from "./Questions";
import ProgressBar from "./ProgressBar";
import Finished from "./FInished";
import Time from "./Timer";

// status: "Loading" | "Error" | "Ready" | "Active"
const initialState = {
  questions: [],
  status: "Loading",
  index: 0,
  answer: null,
  earnedPoints: 0,
  HighestScore: 0,
};
function reducer(state, action) {
  switch (action.type) {
    case "dataReceived": {
      return { ...state, questions: action.payload, status: "Ready" };
    }
    case "dataFailed":
      return { ...state, status: "Error" };

    case "quizActive":
      return { ...state, status: "Active" };

    case "finishQuiz":
      return {
        ...state,
        status: "Finish",
        HighestScore: Math.max(state.HighestScore, state.earnedPoints),
      };

    case "nextQuestion":
      return { ...state, index: state.index + 1, answer: null };

    case "resetQuiz":
      return { ...initialState, questions: state.questions, status: "Ready" };

    case "selectAnswer": {
      const currentQuestion = state.questions[state.index];

      return {
        ...state,
        answer: action.payload,
        earnedPoints:
          action.payload === currentQuestion.correctOption
            ? state.earnedPoints + currentQuestion.points
            : state.earnedPoints,
      };
    }

    default: {
      throw new Error("Unhandled action ");
    }
  }
}

const totalTime = 60;

function App() {
  // const [state, dispatch] = useReducer(reducer, initialState);
  const [
    { questions, status, index, answer, earnedPoints, HighestScore },
    dispatch,
  ] = useReducer(reducer, initialState);

  const [sec, setSec] = useState(totalTime % 60);
  const [min, setMinutes] = useState(Math.floor(totalTime / 60));
  const [timerStarted, setTimerStarted] = useState(false);

  // Reset timer when quiz starts
  useEffect(() => {
    if (status === "Active" && !timerStarted) {
      setSec(totalTime % 60);
      setMinutes(Math.floor(totalTime / 60));
      setTimerStarted(true);
    } else if (status === "Ready") {
      setTimerStarted(false);
    }
  }, [status, timerStarted]);

  useEffect(() => {
    if (status !== "Active") return;

    const interval = setInterval(() => {
      // Check if time is up before decrementing
      if (min === 0 && sec === 0) {
        dispatch({ type: "finishQuiz" });
        return;
      }

      setSec((prevSec) => {
        if (prevSec === 0) {
          setMinutes(min - 1);
          return 59;
        }
        return prevSec - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [status, min, sec]);

  const totalPoints = questions.map((q) => q.points).reduce((a, b) => a + b, 0);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("http://localhost:8000/questions");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        dispatch({ type: "dataReceived", payload: data });
      } catch (error) {
        dispatch({ type: "dataFailed" });
        console.log("Error message:", error.message);
      }
    }

    fetchData();
  }, []);

  console.log(answer);

  return (
    <div className="App">
      <main>
        <Header />
        {status === "Loading" && <Loading />}
        {status === "Error" && <Error />}
        {status === "Ready" && (
          <StartScreen
            numberOfQuestions={questions.length}
            onClickStart={() => {
              dispatch({ type: "quizActive" });
            }}
          />
        )}

        {status === "Active" && (
          <>
            {" "}
            <ProgressBar
              totalPoints={totalPoints}
              getPoints={earnedPoints}
              index={index}
              totalQuestions={questions.length}
              currentQuestion={index + 1}
            />
            <Questions
              question={questions[index]}
              dispatch={dispatch}
              answer={answer}
              currentInd={index}
              totalQuestions={questions.length}
            >
              <Time min={min} sec={sec} />
            </Questions>
          </>
        )}
        {status === "Finish" && (
          <Finished
            points={earnedPoints}
            maxPossiblePoints={totalPoints}
            HighestScore={HighestScore}
            dispatch={dispatch}
          />
        )}
      </main>
    </div>
  );
}

export default App;
