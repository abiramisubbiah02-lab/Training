import React from 'react'
import Passname from './Passname'

const Usercard = () => {
    let Names=[
        {name:"Abi",
        age:25}
    
    ]
  return (
    <div>
      <Passname myName={Names}/>
    </div>
  )
}

export default Usercard
