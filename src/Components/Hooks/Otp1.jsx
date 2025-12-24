import { useFormik } from 'formik'
import React, { useState } from 'react'
import * as yup from 'yup'
import Cookies from 'js-cookie'

const Otp1 = () => {

  const [showOtp, setShowOtp] = useState(false)

  const ValidationSchema = yup.object({
    phonenum: yup
      .string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone number is required"),

    otp: yup
      .string()
      .matches(/^[0-9]{6}$/, "OTP must be 6 digits")
      .required("OTP is required")
  })

  const generateOtp = () => {
    const otp = Math.floor(100000 + Math.random() * 900000)

    Cookies.set("otp", otp, { expires: 2 / 60*24 })   

    alert(`Your OTP is ${otp}`) 
  }

  const formik = useFormik({
    initialValues: {
      phonenum: '',
      otp: ''
    },
    validationSchema: ValidationSchema,

    onSubmit: (values, { resetForm }) => {

      const storedPhone = Cookies.get("phone")
      const storedOtp = Cookies.get("otp")

      if (
        storedPhone === values.phonenum &&
        storedOtp === values.otp
      ) {
        alert("Phone & OTP verified successfully ")
      } else {
        alert("Invalid phone or OTP ")
      }



      resetForm()
      Cookies.remove("otp")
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

      
        {showOtp && (
          <>
            <input
              type="text"
              name="otp"
              placeholder="Enter OTP"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.otp}
            />

            {formik.touched.otp && formik.errors.otp && (
              <p className="text-danger">{formik.errors.otp}</p>
            )}
          </>
        )}

        <br /><br />

        <button type="submit">Verify</button>

      </form>
    </div>
  )
}

export default Otp1
