import React, { useState } from 'react'

const Rockpaper = () => {
    const choices = ["rock", "paper", "scissor"];

  const [gameStarted, setGameStarted] = useState(false);
  const [round, setRound] = useState(0);
  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [finalWinner, setFinalWinner] = useState("");

  function startGame() {
    setGameStarted(true);
    setRound(0);
    setUserScore(0);
    setComputerScore(0);
    setFinalWinner("");
  }

  function play(userPick) {
    if (round >= 3) return; // Stop after 3 rounds

    const compPick = choices[Math.floor(Math.random() * 3)];
    setUserChoice(userPick);
    setComputerChoice(compPick);

    // Decide winner of each round
    if (
      (userPick === "rock" && compPick === "scissor") ||
      (userPick === "paper" && compPick === "rock") ||
      (userPick === "scissor" && compPick === "paper")
    ) {
      setUserScore(prev => prev + 1);
    } else if (userPick !== compPick) {
      setComputerScore(prev => prev + 1);
    }

    const newRound = round + 1;
    setRound(newRound);

    // When round 3 ends → final winner
    if (newRound === 3) {
      setTimeout(() => {
        if (userScore > computerScore)
          setFinalWinner("You Win the Game 🎉");
        else if (computerScore > userScore)
          setFinalWinner("Computer Wins 🤖");
        else 
          setFinalWinner("Match Draw 😐");
      }, 500);
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {!gameStarted && (
        <>
          <h1>Rock Paper Scissor</h1>
          <button onClick={startGame}>Start Game</button>
        </>
      )}

      {gameStarted && (
        <>
          <h2>Round: {round} / 3</h2>

          <h3>User: {userScore} | Computer: {computerScore}</h3>

          {round < 3 && (
            <div>
              <h3>Choose your move:</h3>
              <button onClick={() => play("rock")}>Rock</button>
              <button onClick={() => play("paper")}>Paper</button>
              <button onClick={() => play("scissor")}>Scissor</button>
            </div>
          )}

          <h3>Your Choice: {userChoice}</h3>
          <h3>Computer Choice: {computerChoice}</h3>

          {finalWinner && (
            <>
              <h1>{finalWinner}</h1>
              <button onClick={startGame}>Play Again</button>
            </>
          )}
        </>
      )}
    </div>
  )
}

export default Rockpaper
