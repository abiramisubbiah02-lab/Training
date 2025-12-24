import React, { useState } from 'react'

const Textcase = () => {

    let[Letter,setLetter]=useState('')
    let[Result,setResult]=useState('')
    function submitHandler(){
        const upper=Letter.toUpperCase();
        setResult(upper);
    }
  return (
    <div>
       <input onChange={(e)=>setLetter(e.target.value)}  value={Letter} />
       <button onClick={submitHandler}>click</button>
       <p>{Result}</p>
    </div>
  )
}

export default Textcase
