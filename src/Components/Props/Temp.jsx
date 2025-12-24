import React, { useState } from 'react'



const Temp = () => {
   const [Temper, setTemper] = useState(0);
  const [result, setResult] = useState(0);

  function submitHandler() {
    const fahrenheit = (Temper * 9/5) + 32;
    setResult(fahrenheit);
  }

  return (
    <div>
      <input 
       
        value={Temper}
        onChange={(e) => setTemper(e.target.value)} 
      />
      <button onClick={submitHandler}>Convert</button>
      <p>Fahrenheit:{result}</p>
    </div>
  )
}

export default Temp
