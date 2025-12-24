import React, { useState } from 'react'

const Fontsize = () => {
    let [Size,setSize]=useState(10)
    
  return (
    <div>
      <p>i am abirami</p>
      <button onClick={()=>setSize(Size+1) }>increase</button>
      <button onClick={()=>setSize(Size-1) }>decrease</button>
    </div>
  )
}

export default Fontsize
