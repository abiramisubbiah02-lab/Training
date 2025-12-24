import React, { useState } from 'react'


const Countchar = () => {

  let [Count,setCount]=useState(0)
  
  return (
    <div>
      <input type="text" placeholder='Enter your name' onChange={(e)=>setCount(e.target.value)} />
      <p>const c={Count.split(" ")}</p>
      <p>{Count.length}</p>
    </div>
  )
}

export default Countchar
