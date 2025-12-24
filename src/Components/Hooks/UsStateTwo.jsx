import React, { useState } from 'react'
import { use } from 'react'

const UsStateTwo = () => {

    let [name,setName]=useState('')

    let [result,setResult]=useState('')
 

    function reverseName(){
        // console.log(name);
        console.log(typeof(name));
        
        
    let rev=''

    for(let i=name.length-1; i>=0; i--){
        rev+=name[i]
    }
    console.log(rev);

    setName('')
     setResult(rev)

   
    }


    // function removeDuplicates(){

    //     console.log(typeof(name));
    //     let arr=name.split(',')
    //     console.log(arr);
        
    // }
  return (
    <div>

        <input onChange={(e)=>setName(e.target.value)} value={name}/>

        <button onClick={reverseName}>find reverse</button>

        {/* <button onClick={removeDuplicates}>remov dup</button> */}

        <p className='text-success'>{result}</p>
      
    </div>
  )
}

export default UsStateTwo

// string to number=> parseInt(num)
// 

//remove duplicates
//find the middle element of array
//find the occuerance of given string [obj]