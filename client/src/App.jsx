// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App 





import { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Multi Language",
      "Home Text Markup Language",
    ],
    answer: 0,
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["Python", "CSS", "Java", "C++"],
    answer: 1,
  },
  {
    question: "Which hook is used to manage state in React?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: 1,
  },
  {
    question: "Which database is commonly used with MERN?",
    options: ["MySQL", "Oracle", "MongoDB", "SQLite"],
    answer: 2,
  },
  {
    question: "What does API stand for?",
    options: [
      "Application Programming Interface",
      "Advanced Program Internet",
      "Application Process Integration",
      "Automated Programming Input",
    ],
    answer: 0,
  },
];

function App() {
  const [playerName, setPlayerName] = useState("");
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[current];

  function startQuiz() {
    if (!playerName.trim()) {
      alert("Please enter your name!");
      return;
    }
    setStarted(true);
  }

  function nextQuestion() {
    if (selected === null) return;

    if (selected === question.answer) {
      setScore((prev) => prev + 10);
    }

    if (current === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrent((prev) => prev + 1);
      setSelected(null);
    }
  }

  function restartQuiz() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setStarted(false);
    setPlayerName("");
  }

  return (
    <div className="app">
      <header className="header">
        <h1>⚡ Live Quiz Game</h1>
        <p>Challenge Yourself • Test Your Knowledge</p>
      </header>

      <main className="quiz-card">
        {!started ? (
          <div className="home">
            <div className="emoji">🎯</div>
            <h2>Welcome to Quiz Arena!</h2>
            <p>Enter your name and start the quiz.</p>

            <input
              type="text"
              placeholder="Enter your name"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
            />

            <button className="main-btn" onClick={startQuiz}>
              Start Quiz 🚀
            </button>
          </div>
        ) : finished ? (
          <div className="result">
            <div className="emoji">🏆</div>
            <h2>Quiz Completed!</h2>
            <h3>Congratulations, {playerName}!</h3>
            <div className="score">{score} / 50</div>
            <p>You answered all questions.</p>
            <button className="main-btn" onClick={restartQuiz}>
              Play Again
            </button>
          </div>
        ) : (
          <div className="quiz">
            <div className="quiz-info">
              <span>Player: {playerName}</span>
              <span>Question {current + 1} / {questions.length}</span>
            </div>

            <div className="progress-bg">
              <div
                className="progress"
                style={{
                  width: `${((current + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h2>{question.question}</h2>

            <div className="options">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  className={`option ${
                    selected === index ? "selected" : ""
                  }`}
                  onClick={() => setSelected(index)}
                >
                  <span>{String.fromCharCode(65 + index)}.</span>
                  {option}
                </button>
              ))}
            </div>

            <button
              className="main-btn"
              onClick={nextQuestion}
              disabled={selected === null}
            >
              {current === questions.length - 1
                ? "Finish Quiz"
                : "Next Question →"}
            </button>
          </div>
        )}
      </main>

      <footer>© 2026 Quiz Arena | Built with React</footer>
    </div>
  );
}

export default App;

