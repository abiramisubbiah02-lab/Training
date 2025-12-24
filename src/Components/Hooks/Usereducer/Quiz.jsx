import React, { useReducer , useEffect } from "react";

const questions = [
  {
    question: "What is the main purpose of useReducer?",
    options: [
      "To manage simple state",
      "To manage complex state logic",
      "To handle API calls",
      "To style components"
    ],
    answer: 1
  },
  {
    question: "What does useReducer return?",
    options: [
      "state only",
      "dispatch only",
      "state and dispatch",
      "state and setState"
    ],
    answer: 2
  },
  {
    question: "Reducer function receives which arguments?",
    options: [
      "props and state",
      "state and action",
      "action and dispatch",
      "state and effect"
    ],
    answer: 1
  }
];

// Initial State
const initialState = {
  currentQuestion: 0,
  score: 0,
  selectedOption: null,
  showResult: false,
  timer:0
};

// Reducer Function
function reducer(state, action) {
  switch (action.type) {
   
    case "SELECT_OPTION":
      return { ...state, selectedOption: action.payload
       
      };
       case "TICK":
      return {
        ...state,
        timer: state.timer - 1,
      };

    case "NEXT_QUESTION":
      const isCorrect =
        state.selectedOption ===
        questions[state.currentQuestion].answer;

      return {
        ...state,
        score: isCorrect ? state.score + 1 : state.score,
        currentQuestion: state.currentQuestion + 1,
        selectedOption: null,
        showResult:
          state.currentQuestion + 1 === questions.length, timer: 30,
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

const Quiz = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
   useEffect(() => {
    const interval = setInterval(() => {
      dispatch({ type: "TICK" });
    }, 1000);

    return () => clearInterval(interval);
  }, [state.currentQuestion]);

 
  useEffect(() => {
    if (state.timer === 0) {
      if (state.currentQuestion < questions.length) {
        dispatch({ type: "NEXT_QUESTION" });
      } 
    }
  }, [state.timer]);

  if (state.showResult) {
    return (
      <div>
        <h2>Quiz Completed </h2>
        <h3>
          Score: {state.score} / {questions.length}
        </h3>
        <button onClick={() => dispatch({ type: "RESET" })}>
          Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2>
        Question {state.currentQuestion + 1}
      </h2>
 
         Time Left: {state.timer}s
     

      <h3>{questions[state.currentQuestion].question}</h3>

      {questions[state.currentQuestion].options.map((opt, index) => (
        <div key={index}>
          <input
            type="radio"
            name="option"
            checked={state.selectedOption === index}
            onChange={() =>
              dispatch({
                type: "SELECT_OPTION",
                payload: index
              })
            }
          />
          {opt}
        </div>
      ))}

      <br />

      <button
        disabled={state.selectedOption === null}
        onClick={() => dispatch({ type: "NEXT_QUESTION" })}
      >
        Next
      </button>
    </div>
  );
};

export default Quiz;


