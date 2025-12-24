import React from 'react'
import { Card } from 'react-bootstrap'

const Productcard = (props) => {
  return (
    <div>
        {
       props.display.map((cards)=><Card>
       <p>{cards.price}</p>
        <p>{cards.brand}</p>
        <p>{cards.image}</p>
       </Card>)
        }
    </div>
  )
}

export default Productcard
