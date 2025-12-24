import React, { useState} from 'react'
import { Button} from 'react-bootstrap'

const Toggle = () => {

    let [Tog,setTog]=useState(true)
  return (
    <div>
     <Button onClick={() => setTog(!Tog)}>
        {Tog ? "Hide" : "Show"}
      </Button>

      {Tog && <p>This is the toggled text!</p>}
      {/* <Button  onClick={()=>setTog(!Tog)}> */}
       
      {/* </Button> */}
    </div>
  )
}

export default Toggle
