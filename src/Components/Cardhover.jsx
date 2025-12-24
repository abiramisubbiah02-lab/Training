import React from 'react'

import { Card, Button } from 'react-bootstrap';
import './Cardhover.css'
const Cardhover = () => {
    const fruits = [
  {
    name: "Apple",
    color: "Red",
    taste: "Sweet",
    pricePerKg: 150,
    origin: "Kashmir"
  },
  {
    name: "Banana",
    color: "Yellow",
    taste: "Sweet",
    pricePerKg: 60,
    origin: "Kerala"
  },
  {
    name: "Orange",
    color: "Orange",
    taste: "Tangy",
    pricePerKg: 80,
    origin: "Nagpur"
  },
  {
    name: "Mango",
    color: "Yellow",
    taste: "Sweet",
    pricePerKg: 120,
    origin: "Alphonso"
  },
  {
    name: "Grapes",
    color: "Purple",
    taste: "Sweet/Tart",
    pricePerKg: 90,
    origin: "Nashik"
  }
];
  return (
    <div>
    <div  className='cards'>
        {
            fruits.map((fobj)=><Card className='hover' style={{backgroundColor:fobj.color,border:"1px solid white",transition:"all 0.3s ease"}} 
            onMouseEnter={(e) => {
                        console.log(e)
                        
      e.currentTarget.style.backgroundColor = "white";
      e.currentTarget.style.border = `2px solid  ${fobj.color}`;
    }}
    onMouseLeave={(e) => {
          console.log(e)
          console.log(e.currentTarget)
          
      e.currentTarget.style.backgroundColor = fobj.color;
      e.currentTarget.style.border = "1px solid white";
    }}>
        
        <p>{fobj.name}</p>
        <p>{fobj.color}</p>
        <p>{fobj.origin}</p>
        <Button className='butt'>View Details</Button>
       </Card>)
        }
      
    </div>
</div>
  )
}

export default Cardhover
