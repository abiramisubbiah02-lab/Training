import React from 'react'
import { Card } from 'react-bootstrap'

const Noteli = (props) => {
  return (
    <div>
       {
  props.age.map((eli) => (
    <Card >
     {eli.myage >= 18 ? (
        <p>Eligible</p>
      ) : (
        <p>Not Eligible</p>
      )}
    
      
    </Card>
  ))
}
      </div>
  )
}

export default Noteli
