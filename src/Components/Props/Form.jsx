import React, { useState } from 'react'

const Form = () => {
   let [Namee,setNamee]=useState("")
  //  let [Email,setEmail]=useState(emails)
   function nameHandler(e){
        console.log(e);
        console.log(e.target);
        console.log(e.target.value);
        setNamee(e.target.value)
        
        
        

    }
        
  return (
    <div>
      <form action="">
      <input onChange={(e)=>setNamee(e.target.value)} type="text"  />
      </form>
    </div>
  )
}

export default Form
