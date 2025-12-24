import { useFormik } from 'formik'
import React, { useState } from 'react'
import * as yup from 'yup';
import './SimpleForm1.css';
import { Button } from 'react-bootstrap';


const EventForm = () => {
  const [Event, setEvent] = useState({
    firstName: '',
    emailId: '',
    eventdate: '',
    tickets: '',
    request: ''

  })
  const EventSchema = yup.object({
    firstName: yup
      .string()
      .trim()
      .required('First name is required'),

    emailId: yup
      .string()
      .email('Enter a valid email')
      .required('Email is required'),

    eventdate: yup
      .string()
      .matches(
        /^\d{4}-(0?[1-9]|1[0-2])-(0?[1-9]|[12][0-9]|3[01])$/,
        "Enter valid date (YYYY-MM-DD)"
      )
      .required("Event date is required"),
    tickets: yup
      .number()
      .typeError('Tickets must be a number')
      .integer('Tickets must be a whole number')
      .min(1, 'At least 1 ticket')
      .max(10, 'Max 10 tickets') // adjust as needed
      .required('Tickets is required'),
    request: yup
      .string()
      .max(500, 'Request must be 500 characters or less')
      .nullable(), // allows empty/null
  });
  const formik = useFormik({

    initialValues: Event,
    validationSchema:EventSchema,
    onSubmit: (values, { resetForm }) => {
      console.log('ddddddddddddddd')

      console.log("values", values);
      resetForm();

    }
  })
  console.log("formik", formik)
  return (
    <div >
      <h2 style={{marginTop:"100px"}}>Event Form Validation</h2>
      {/* <img src={back} alt="" /> */}
      <form onSubmit={formik.handleSubmit}>
        <div className='designs'>
          <input placeholder='Username' onChange={formik.handleChange} name='firstName' value={formik.values.firstName}
            onBlur={formik.handleBlur} />
          <br /><br />
          <input placeholder='E-mail' onChange={formik.handleChange} name='emailId' value={formik.values.emailId}
            onBlur={formik.handleBlur} />
          {
            (formik.touched.emailId && formik.errors.emailId) && <p className='text-danger'>{formik.errors.emailId}</p>
          }
          <br /><br />
          <input placeholder='Event Date' type='date' onChange={formik.handleChange} name='eventdate' value={formik.values.eventdate}
            onBlur={formik.handleBlur} /><br /><br />
          <input placeholder='Tickets' onChange={formik.handleChange} name='tickets' value={formik.values.tickets}
            onBlur={formik.handleBlur} /><br /><br />
          <input placeholder='Comments' onChange={formik.handleChange} name='request' value={formik.values.request}
            onBlur={formik.handleBlur} /><br /><br />


          {/* <button type="submit">Submit</button> */}


          <Button type='submit'>submit</Button>

        </div>
      </form>
    </div>
  )
}

export default EventForm
