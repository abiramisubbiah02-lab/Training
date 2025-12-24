import React, { useState } from 'react'

const Middle = () => {
    let[Mid,setMid]=useState(0)
    let[Res,setRes]=useState('')
    function middleIndex(){
    let middleIndex = Math.floor(Mid.length / 2);
console.log(Mid[middleIndex]); 
     setMid('')
     setRes(middleIndex)
    }
  return (
    <div>
      <input onChange={(e)=>setMid(e.target.value)}  value={Mid} />
      <button onClick={middleIndex}>Find</button>
      <p>{Res}</p>
    </div>
  )
}

export default Middle
