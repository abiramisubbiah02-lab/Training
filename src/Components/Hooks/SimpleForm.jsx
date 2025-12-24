import React, { useState, button } from 'react'
import './SimpleForm.css';
import back from "../../Assets/backk.webp"

const SimpleForm = () => {
    let [Form,setForm]=useState({
           userName:'',
            email:'',
            Password:'',
            phonenum:''
})

function handleChange(e){
    let result={...Form,[e.target.name]:e.target.value}
console.log(result);
setForm(result)


}
function SubmitHandler(e){
    e.preventDefault()

    setForm(  {
            userName:'',
            email:'',
             Password:'',
            phonenum:''

    })

}

  return (
    <div>
        {/* <img src={back} alt="" /> */}
        <form onSubmit={SubmitHandler}>
        <div className='designs'>
        <input placeholder='Username' onChange={handleChange} name='userName' value={Form.userName} /><br/><br/>
         <input placeholder='E-mail' onChange={handleChange}  name='email'value={Form.email} /><br/><br/>
          <input placeholder='Password' onChange={handleChange} name='Password' value={Form.Password} /><br/><br/>
           <input placeholder='Phone Number' onChange={handleChange} name='phonenum' value={Form.phonenum} /><br/><br/>
           <button type="submit">Submit</button>

      </div>
      </form>
    </div>
  )
}

export default SimpleForm
