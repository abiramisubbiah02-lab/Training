import React, { useState } from 'react'
import { Form } from 'react-bootstrap'
import './Forms2.css'

const Forms2 = () => {
  let [Name, setName] = useState({
    FirstName: '',
    SurName: '',
    DobMonth: '',
    DobYear: '',
    gender: '',
    email: '',
    NewPassword: '',
  });

 let[date,setDate]=useState( [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
  21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
  31
 ]); 
 let[month,setMonth]=useState( [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  11, 12
 ]); 
 let[year,setYear]=useState( [
  2001,2002,2003,2004,2005
 ]); 
    function handleChange(e){
       let result={...Name,[e.target.name]:e.target.value}
       setName(result)
    }
   function submitHandler(e){
        e.preventDefault()
        setName({
          FirstName:'',
          SurName:'',
          Dob:'',
          DobMonth:'',
          DobYear:'',
          gender:'',
          email:'',
          NewPassword:'',
     })

   }




  return (
    
    <div className='boxfacebook'>
         <form onSubmit={submitHandler}>
              <input placeholder='Name' onChange={handleChange} name='Firstname' value={Name.FirstName} />
              <input placeholder='Surname' onChange={handleChange} name='SurName' value={Name.SurName}  /><br /><br />
              <div className='space'>
                <span>
              <select className='boxing'> 
                
                {
              date.map((num)=><option>{num}</option>)
} 
</select>
 <select className='boxing' > 
                {
              month.map((num)=><option>{num}</option>)
} 
</select>
<select className='boxing' > 
                {
              year.map((num)=><option>{num}</option>)
} 
</select>
</span>
</div><br />
 <label>Male <input type='radio' onChange={handleChange} name='gender' value='male'></input></label>
              <label>female <input type='radio' onChange={handleChange} name='gender' value='female'></input></label><br /><br />
              <input placeholder='Email' onChange={handleChange} name='email' value={Name.email} /><br /><br />
              <input placeholder='New Password' onChange={handleChange} name='NewPassword' value={Name.NewPassword} /><br />
              <button type='submit' style={{backgroundColor:"green"}}>Sign Up</button>
         </form>
    </div>
  )
}

export default Forms2
