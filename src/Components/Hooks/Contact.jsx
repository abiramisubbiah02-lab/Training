import { useFormik } from 'formik'
import React, { useState } from 'react'
import * as yup from 'yup';

const Contact = () => {
    const [Check,setCheck]=useState({
       fullName: '',
    shipadd: '',
    creditnum: '',
    expirydate: '',
    pin: ''
})
 const validationSchema= yup.object({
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
 const formik=useFormik({
      initialValues:Check,
      validationSchema,
      onSubmit:(values,{ resetform })=>{
        console.log(values);
      resetform()
console.log(formik)
      }

})

  return (
    <div>
      <form onSubmit={formik.handleSubmit}>
      <input placeholder='Fullname' onChange={formik.handleChange} name='fullName' value={formik.values.fullName} 
      onBlur={formik.handleBlur}/> <br /><br />
       <input placeholder='Shipping Address' onChange={formik.handleChange} name='shipadd' value={formik.values.shipadd} 
      onBlur={formik.handleBlur}/>
      {
            (formik.touched.shipadd && formik.errors.shipadd) && <p className='text-danger'>{formik.errors.shipadd}</p>
          } <br /><br />
      <input placeholder='Credit Number' onChange={formik.handleChange} name='creditnum' value={formik.values.creditnum} 
      onBlur={formik.handleBlur}/> 
       {
            (formik.touched.creditnum && formik.errors.creditnum) && <p className='text-danger'>{formik.errors.creditnum}</p>
          }<br /><br />
      <input placeholder='Expiry Date' onChange={formik.handleChange} name='expirydate' value={formik.values.expirydate} 
      onBlur={formik.handleBlur}/>
      {
            (formik.touched.expirydate && formik.errors.expirydate) && <p className='text-danger'>{formik.errors.expirydate}</p>
          } <br /><br />
       <input placeholder='Pin Number'type='password' onChange={formik.handleChange} name='pin' value={formik.values.pin} 
      onBlur={formik.handleBlur}/>
        {
            (formik.touched.pin && formik.errors.pin) && <p className='text-danger'>{formik.errors.pin}</p>
          }  <br /><br />
          
      <button type="submit">Submit</button>
      </form>
   </div>
  )
}

export default Contact;

