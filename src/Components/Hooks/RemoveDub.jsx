import React, { useState } from 'react'

const RemoveDub = () => {
    let[Arr,setArr]=useState('')
    let[Result,setResult]=useState('')



     function Dup() {
        let uniqueArr = [];
for (let i = 0; i < Arr.length; i++) {
  if (!uniqueArr.includes(Arr[i])) {
    uniqueArr.push(Arr[i]);
  }
  console.log(uniqueArr);
  setArr('')
  setResult(uniqueArr)
  
}

        
      }
  return (
    <div>
     <input onChange={(e)=>setArr(e.target.value.split(","))} value={Arr}/>
     <button onClick={Dup}>Remove</button> 
     <p className='text-success'>{Result}</p>

      {/* <input onChange={(e)=>setName(e.target.value)} value={name}/>

        <button onClick={reverseName}>find reverse</button> */}
    </div>
  )
}

export default RemoveDub
