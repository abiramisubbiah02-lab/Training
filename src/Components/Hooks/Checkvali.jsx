import React, { useState } from 'react'
import * as yup from 'yup'
import { useFormik } from "formik"

const Checkvali = () => {
    

  const [Submitted, setSubmitted] = useState(false)

  const ValidationSchema = yup.object({
    username: yup.string()
      .min(3, "Minimum 3 letters")
      .required("Username is required"),

    email: yup.string()
      .email("Invalid email format")
      .required("Email is required"),

    password: yup.string()
      .min(6, 'Password must be at least 6 characters')
      .required('Password is required'),

    phonenum: yup.string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone number is required")
  })

  const formik = useFormik({
    initialValues: {
        id:Date.now(),
      username: '',
      email: '',
      password: '',
      phonenum: ''
    },
    validationSchema: ValidationSchema,   
    onSubmit: (values, { resetForm }) => {
      console.log(values)
      let jsonForm=JSON.stringify(formik.values)
    localStorage.setItem('values',jsonForm)
      setSubmitted(true)
      resetForm()
    }
  })
    
  return (
    <form onSubmit={formik.handleSubmit}>
        <h2>Sign Up</h2>

      <input
        type="text"
        name="username"
        placeholder="Enter your name"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.username}
      />
      {formik.touched.username && formik.errors.username && (
        <p className="text-danger">{formik.errors.username}</p>
      )}

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Enter your Email"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.email}
      />
      {formik.touched.email && formik.errors.email && (
        <p className="text-danger">{formik.errors.email}</p>
      )}

      <br /><br />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.password}
      />
      {formik.touched.password && formik.errors.password && (
        <p className="text-danger">{formik.errors.password}</p>
      )}

      <br /><br />

      <input
        type="text"
        name="phonenum"
        placeholder="Phone Number"
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        value={formik.values.phonenum}
      />
      {formik.touched.phonenum && formik.errors.phonenum && (
        <p className="text-danger">{formik.errors.phonenum}</p>
      )}

      <br /><br />

      <button type="submit">Submit</button>

      {Submitted && <h2>Form submitted successfully</h2>}

    </form>
    //  <button type="submit">Store value</button>
  )
}

export default Checkvali
