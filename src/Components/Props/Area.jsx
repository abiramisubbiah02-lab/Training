import React, { useState } from 'react'

const Area = () => {

    let [length,setLength]=useState(0)
        let [width,setWidth]=useState(0)
       
  return (
    <div>
      
<input placeholder='len' onChange={(e)=>setLength(e.target.value)} />
<input placeholder='width' onChange={(e)=>setWidth(e.target.value)} />
<input  />
<p>{length*width/2} cm</p>
    </div>
  )
}

export default Area
