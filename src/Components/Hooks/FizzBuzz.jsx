import React, { useState } from 'react'

const FizzBuzz = () => {
   let[Fizz,setFizz]=useState(0)
   let[Result,setResult]=useState('')
   function submitHandler(a){
     if((a%5==0)&&(a%3==0)){
         return 'Fizz Buzz'
        }else if(a%3==0){
          return 'Fizz'    
        }else if(a%5==0){
           return 'Buzz'    
        }else{
           return 'No Fizz Buzz'       
        }
       setResult(submitHandler)
   }
  return (
    <div>
       <input placeholder='Enter a number' onChange={(e)=>setFizz(e.target.value)}value={Fizz} />
       <button onClick={()=>setResult(submitHandler(Fizz))} >Click</button>
       <p>{Result}</p>
    </div>
  )
}

export default FizzBuzz
