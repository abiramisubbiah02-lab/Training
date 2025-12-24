import { useFormik } from "formik"
import { Form } from "react-bootstrap"
import * as yup from 'yup';

import React, { useState } from 'react'

const Enquiry = () => {
  const [Feedback, setFeedback] = useState({
    username: '',
    email: '',
    phonenum: '',
    comment: ''
  })
  const [Submitted, setSubmitted] = useState(false)
  const enquirySchema= yup.object({
      username: yup.string()
        .required("Username is required")
        .min(3, "Minimum 3 letters"),

      email: yup.string()
        .email("Invalid email format")
        .required("Email is required"),

      phonenum: yup.string()
        .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
        .required("Phone number is required"),

      comment: yup.string()
        .required("Comment is required")
        .min(5, "Minimum 5 characters")
    })
     const [Check,setCheck]=useState({
           fullName: '',
        shipadd: '',
        creditnum: '',
        expirydate: '',
        pin: ''
    })
     const contactSchema= yup.object({
          fullName: yup.string()
            .required("Full Name is required")
            .min(3, "Minimum 3 characters"),
    
          shipadd: yup.string()
            .required("Shipping Address is required")
            .min(5, "Enter a valid address"),
    
          creditnum: yup.string()
            .matches(/^[0-9]{16}$/, "Credit card must be 16 digits")
            .required("Credit card number is required"),
    
          expirydate: yup.string()
            .matches(
              /^(0[1-9]|1[0-2])\/\d{2}$/,
              "Expiry format must be MM/YY"
            )
            .required("Expiry date is required"),
    
          pin: yup.string()
            .matches(/^[0-9]{3}$/, "PIN must be 3 digits")
            .required("PIN is required")
        })
      const formik = useFormik({
    initialValues: Feedback,
    validationSchema: enquirySchema,
    onSubmit: (values, { resetForm }) => {
      console.log("values", values)
      setSubmitted(true);
      resetForm()
    }

  })
  console.log(formik);

   const formik1 = useFormik({
    initialValues: Check,
    validationSchema: contactSchema,
    onSubmit: (values, { resetForm }) => {
      console.log("values", values)
      setSubmitted(true);
      resetForm()
    }

  })
  console.log(formik1);


  return (
    <div>

      <div>
      <form onSubmit={formik.handleSubmit}>
        <input placeholder='Enter your name' onChange={formik.handleChange} name='username' value={formik.values.username}
          onBlur={formik.handleBlur} /> <br /><br />
        <input placeholder='Enter your Email' onChange={formik.handleChange} name='email' value={formik.values.email}
          onBlur={formik.handleBlur} /> 
          {
            (formik.touched.email && formik.errors.email) && <p className='text-danger'>{formik.errors.email}</p>
          }<br /><br />
        <input placeholder='Mobile Number' onChange={formik.handleChange} name='phonenum' value={formik.values.phonenum}
          onBlur={formik.handleBlur} />  <br /><br />
        <input placeholder='Comment' onChange={formik.handleChange} name='comment' value={formik.values.comment}
          onBlur={formik.handleBlur} />  <br /><br />
        <button type='submit'>Submit</button>
    {Submitted && (<h2>form submitted successfully</h2>)}
      </form>
    </div>
    <div>
      <form onSubmit={formik1.handleSubmit}>
      <input placeholder='Fullname' onChange={formik1.handleChange} name='fullName' value={formik1.values.fullName} 
      onBlur={formik1.handleBlur}/> <br /><br />
       <input placeholder='Shipping Address' onChange={formik1.handleChange} name='shipadd' value={formik1.values.shipadd} 
      onBlur={formik1.handleBlur}/>
      {
            (formik1.touched.shipadd && formik1.errors.shipadd) && <p className='text-danger'>{formik1.errors.shipadd}</p>
          } <br /><br />
      <input placeholder='Credit Number' onChange={formik1.handleChange} name='creditnum' value={formik1.values.creditnum} 
      onBlur={formik1.handleBlur}/> 
       {
            (formik1.touched.creditnum && formik1.errors.creditnum) && <p className='text-danger'>{formik1.errors.creditnum}</p>
          }<br /><br />
      <input placeholder='Expiry Date' onChange={formik1.handleChange} name='expirydate' value={formik1.values.expirydate} 
      onBlur={formik1.handleBlur}/>
      {
            (formik1.touched.expirydate && formik1.errors.expirydate) && <p className='text-danger'>{formik1.errors.expirydate}</p>
          } <br /><br />
       <input placeholder='Pin Number' onChange={formik1.handleChange} name='pin' value={formik1.values.pin} 
      onBlur={formik1.handleBlur}/>
        {
            (formik1.touched.pin && formik1.errors.pin) && <p className='text-danger'>{formik1.errors.pin}</p>
          }  <br /><br />
      <button type="submit">Submit</button>
      </form>
   </div>
   </div>
  )
}

export default Enquiry
