import React, { useState } from 'react'

const Scissor = () => {
    const Choice = ["rock", "paper", "scissors"]
    let [Start, setStart] = useState(false)
    let [Round, setRound] = useState(0)
    let [UserChoice, setUserChoice] = useState(0)
    let [CompChoice, setCompChoice] = useState(0)
    let [UserScore, setUserScore] = useState(0)
    let [CompScore, setCompScore] = useState(0)
    let [DecideWin, setDecideWin] = useState("")
    function StartGame{
        setStart(true)
        setRound(0)
        setUserChoice(0)
        setCompChoice(0)
        setDecideWin("")
    }
    function PlayGame(Userpick) {
        if (Round >= 3)
            return false

        const Computer = Choice[Math.floor(Math.random() * 3)]
        setUserChoice(Userpick)
        setCompChoice(Computer)


        if ((Userpick === "rock") && (Computer === "scissors") ||
            (Userpick === "paper") && (Computer === "rock") ||
            (Userpick === "scissors") && (Computer === "paper")) {
            setUserScore(prev = +1)

        } else if (Computer !== Userpick) {
            setCompScore(prev += 1)
        }
        const NewRound = Round + 1
        setRound(NewRound)
        if (NewRound === 3) {
            if (UserScore > Computer) {
                setDecideWin("User won the match")
            } else if (UserScore < Computer) {
                setDecideWin("Boot won the match")
            } else {
                setDecideWin("Match Draw")
            }
        }

    }


    return (
        <div>
            {!Start && (
                <>
                    <h1>Rock Paper Scissor</h1>
                    <button onClick={Start}>Start Game</button>
                </>
            )}

            {Start && (
                <>
                    <h2>Round: {Round} / 3</h2>

                    <h3>User: {UserScore} | Computer: {computer}</h3>

                    {Round < 3 && (
                        <div>
                            <h3>Choose your move:</h3>
                            <div style={{display:"flex",flexWrap:"wrap",gap:"20px"}}>
                            <button onClick={() => play("rock")}>Rock</button>
                            <button onClick={() => play("paper")}>Paper</button>
                            <button onClick={() => play("scissor")}>Scissor</button>
                            </div>
                        </div>
                    )}

                    <h3>Your Choice: {UserChoice}</h3>
                    <h3>Computer Choice: {CompChoice}</h3>

                    {DecideWin && (
                        <>
                            <h1>{DecideWin}</h1>
                            <button onClick={Start}>Play Again</button>
                        </>
                    )}
                </>
            )}

        </div>
    )
}

export default Scissor


