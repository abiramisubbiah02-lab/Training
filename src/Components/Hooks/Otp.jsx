import { useFormik } from 'formik'
import React, { useState } from 'react'
import * as yup from 'yup'
import Cookies from 'js-cookie';

const Otp = () => {

  const [otp, setOtp] = useState(null)

  const generateOtp = () => {
    const newOtp = Math.floor(100000 + Math.random() * 900000)
    setOtp(newOtp)
    Cookies.set("otp", newOtp)
    alert("Your OTP is" + newOtp) 
  }

  const ValidationSchema = yup.object({
    phonenum: yup
      .string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone number is required")
  })

  const formik = useFormik({
    initialValues: {
      phonenum: ''
    },
    validationSchema: ValidationSchema,
    onSubmit: (values, { resetForm }) => {
      console.log(values)
      Cookies.set("phone", values.phonenum,{expires: 2/60*24})
      resetForm()
    }
  })

  return (
    <div>
      <form onSubmit={formik.handleSubmit}>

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

        <button type="submit">Submit Phone</button><br /><br />
        <button type="button" onClick={generateOtp}>
          Generate OTP
        </button>

      </form>
    </div>
  )
}

export default Otp
