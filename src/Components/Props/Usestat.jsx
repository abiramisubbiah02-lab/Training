import React, { useState } from 'react'
import { Button, Card } from 'react-bootstrap'

const UseStat = () => {

    let [colr,setColr]=useState('gray')

    let [name,setName]=useState('guest')

    let [fnt,setFnt]=useState(0)


    let [isShow,setIsShow]=useState(false)

    function nameHandler(e){
        console.log(e);
        console.log(e.target);
        console.log(e.target.value);
        setName(e.target.value)
        
        
        

    }

    let [length,setLength]=useState(0)
    let [width,setWidth]=useState(0)

  return (
    <div >

        <input placeholder='get name' onChange={nameHandler}/> 

        <p style={{fontSize:`${fnt}px`}}>{name.toUpperCase()}</p>

        <input onChange={(e)=>setColr(e.target.value)} placeholder='color' />

        <input onChange={(e)=>setFnt(e.target.value)} type='number'/>

      

       {
  isShow ? <Button>Like</Button> : <Button variant='danger'>dislike</Button>
}

       {
  isShow ? <p>Hey this is abi</p> : <p>hey this is Thanuj</p>
      }

 <Button onClick={()=>setIsShow(!isShow)}>{isShow?'hide':'show'}</Button> 


{
   isShow && <Card>
        <h1>Visit me</h1>
        <Button>Contact</Button>
    </Card>



}


<input placeholder='len' onChange={(e)=>setLength(e.target.value)} />
<input placeholder='width' onChange={(e)=>setWidth(e.target.value)} />

<p>{length*width} cm</p>

    </div>
  )
}

export default UseStat