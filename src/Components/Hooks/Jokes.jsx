import React, { useState } from 'react'
const Jokes = () => {
   const [jokes] = useState([
    { id: 1, joke: "Why don’t programmers like nature? It has too many bugs." },
    { id: 2, joke: "Why do JavaScript developers wear glasses? Because they don't C#." },
    { id: 3, joke: "Why was the JavaScript array sad? It had too many issues." },
    { id: 4, joke: "Why do programmers prefer dark mode? Because light attracts bugs!" },
    { id: 5, joke: "What is a programmer’s favourite hangout place? The Foo Bar!" }
  ]);

  const [currentJoke, setCurrentJoke] = useState({});
  const [bgColor, setBgColor] = useState("#ffffff"); 

  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  function generateJoke() {
    const randomIndex = Math.floor(Math.random() * jokes.length);
    setCurrentJoke(jokes[randomIndex]);

   
    setBgColor(getRandomColor());
  }

  return (
    <div
      style={{
        backgroundColor: bgColor,
        minHeight: "100px",
        borderRadius: "10px",
        transition: "0.5s ease" 
      }}
    >
      

      {currentJoke.joke && <p>{currentJoke.joke}</p>}

      <button onClick={generateJoke}>Get Random Joke</button>
    </div>
  )
}

export default Jokes
