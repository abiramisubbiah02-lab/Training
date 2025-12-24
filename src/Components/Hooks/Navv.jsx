import React from 'react'
import { NavLink } from 'react-router-dom'

const Navv = () => {
  return (
    <div>
      <NavLink to=''
      className={({ isActive }) =>
        isActive ? "active-link" : "inactive-link"
    }>Form</NavLink>

    <NavLink to='/forms'
      className={({ isActive }) =>
        isActive ? "active-link" : "inactive-link"
    }>Temperature</NavLink>
     <NavLink to='/Checks'
      className={({ isActive }) =>
        isActive ? "active-link" : "inactive-link"
    }>Sign Up</NavLink>
    <NavLink to='/login'
      className={({ isActive }) =>
        isActive ? "active-link" : "inactive-link"
    }>Log In</NavLink>
    <NavLink to='/otp'
      className={({ isActive }) =>
        isActive ? "active-link" : "inactive-link"
    }>One time password</NavLink>

    <NavLink to='/otpp'
      className={({ isActive }) =>
        isActive ? "active-link" : "inactive-link"
    }>check Otp</NavLink>
    </div>
  )
}

export default Navv
