import React, { useState } from 'react'
import * as yup from 'yup';
import { useFormik } from "formik"

const Check = () => {
     const [Check, setCheck] = useState({
        username: '',
        email: '',
        password: '',
        phonenum: ''
      })
      const [Submitted, setSubmitted] = useState(false)
      const ValidationSchema= yup.object({
            username: yup.string()
              .required("Username is required")
              .min(3, "Minimum 3 letters"),
      
            email: yup.string()
              .email("Invalid email format")
              .required("Email is required"),
              
           password: yup
               .string()
            .min(6, 'Password must be at least 6 characters')
             .required('Password is required'),

              phonenum: yup.string()
              .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
              .required("Phone number is required")
          })
           const formik = useFormik({
              initialValues: Check,
              ValidationSchema : ValidationSchema,
              onSubmit: (values, { resetForm }) => {
                console.log("values", values)
                setSubmitted(true);
                resetForm()
              }
          
            })
  return (
    <div>
       <form onSubmit={formik.handleSubmit}>
        <input placeholder='Enter your name' type='name' onChange={formik.handleChange} name='username' value={formik.values.username}
          onBlur={formik.handleBlur} /> <br /><br />
        <input placeholder='Enter your Email' type='email' onChange={formik.handleChange} name='email' value={formik.values.email}
          onBlur={formik.handleBlur} /> 
          {
            (formik.touched.email && formik.errors.email) && <p className='text-danger'>{formik.errors.email}</p>
          }<br /><br />
        <input placeholder='Password' type='password' onChange={formik.handleChange} name='password' value={formik.values.password}
          onBlur={formik.handleBlur} /> 
          {
            (formik.touched.password && formik.errors.password) && <p className='text-danger'>{formik.errors.password}</p>
          } <br /><br />
        <input placeholder='Phone Number' onChange={formik.handleChange} name='phonenum' value={formik.values.phonenum}
          onBlur={formik.handleBlur} /> 
          {
            (formik.touched.phonenum && formik.errors.phonenum) && <p className='text-danger'>{formik.errors.phonenum}</p>
          } <br /><br />
        <button type='submit'>Submit</button>
    {Submitted && (<h2>form submitted successfully</h2>)}
      </form>
    </div>
  )
}

export default Check
