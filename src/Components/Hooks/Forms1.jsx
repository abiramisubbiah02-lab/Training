import React, { useState } from 'react'
import { Button } from 'react-bootstrap';

const Forms1 = () => {
    let [user,setUser]=useState(
        {
            userName:'',
            email:'',
            lang:'English',
            gender:''

    }
)

function handleChange(e){
    let result={...user,[e.target.name]:e.target.value}
console.log(result);
setUser(result)


}

function submitHandler(e){
    e.preventDefault()

    console.log(user);

    
    setUser(  {
            userName:'',
            email:'',
            lang:'English',
            gender:''

    })
    

}
  return (
    <div>

       <form onSubmit={submitHandler}>

         <input placeholder='name' onChange={handleChange} name='userName' value={user.userName} />
              <input placeholder='email' onChange={handleChange} name='email' value={user.email} />

              <select name='lang' onChange={handleChange}> 
                <option>select lang</option>
                <option>Tamil</option>
                <option>English</option>
                <option>Hindi</option>
              </select>

              <label>Male <input type='radio' onChange={handleChange} name='gender' value='male'></input></label>
                            <label>female <input type='radio' onChange={handleChange} name='gender' value='female'></input></label>

      
      <Button type='submit' >save</Button>


       </form>
  
    </div>
  )
}

export default Forms1
