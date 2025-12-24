import React from 'react'
import { Card } from 'react-bootstrap';

const Oddcard = () => {
    const numbers = [
        { one: 1 },
        { two: 2 },
        { three: 3 },
        { four: 4 },
        { five: 5 }
    ];


    

    return (

        <div className='cards'>
            {
                numbers.map((num , index) => (<Card style={{ backgroundColor: index % 2 === 0 ? "red" : "yellow" }}

>
                    <p>{num.one}</p>
                    <p>{num.two}</p>
                    <p>{num.three}</p>
                    <p>{num.four}</p>
                    <p>{num.five}</p>


                </Card>
                ))
            }
        </div>


    )
}

export default Oddcard
