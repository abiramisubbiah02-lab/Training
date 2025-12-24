import React from 'react'
import { Card } from 'react-bootstrap'
import './Passname.css'

const Passname = (props) => {
  return (
    <div>
     {
       props.myName.map((passname)=><Card className='p-2 m-4' style={{width:"200px",height:"100px",backgroundColor:"pink"}}
       onMouseEnter={(e) => {
     e.currentTarget.style.backgroundColor = "gray";
      e.currentTarget.style.border = `2px solid  ${passname.color}`;
    }}
   >
       
         <p>{"My name is " + passname.name}</p>
          <p>{"My age is " + passname.age}</p>

        </Card>)
     }
    </div>
  )
}

export default Passname
