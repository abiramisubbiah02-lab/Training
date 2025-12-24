// import axios from 'axios'
// import React, { useEffect, useState } from 'react'

// const Ecart = () => {
//     let [cart,setCart]=useState([])
//      function getData(){
//         axios.get('https://fakestoreapi.com/products')
//         .then(res=>{
//             console.log(res)  
//             setCart(res)
//         }     )
        
//     }

//     let carting=[{
//         selector:cart=>cart.image,
//     },
// {
//         selector:cart=>cart.price,
//     },{
//         selector:cart=>cart.rating,
//     }]
//      useEffect(()=>{
//             getData()
//         },[])
//   return (
//     <div>
//       <cart>data={cart}
//       columns={carting}
//       </cart>
//     </div>
//   )
// }

// export default Ecart
import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Ecart = () => {
  const [cart, setCart] = useState([])

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(res => {
        setCart(res.data)
      })
      .catch(err => console.log(err))
  }, [])

  return (
    <div>
      {cart.map((item) => (
        <div key={item.id}>
          <img src={item.image} width="100" />
          <h3>{item.title}</h3>
          <p>Price: ${item.price}</p>
        </div>
      ))}
      {cart.map((item) => (
        <div key={item.id}>
          <img src={item.image} width="100" />
          <h3>{item.title}</h3>
          <p>Price: ${item.price}</p>
        </div>
      ))}
    </div>
  )
}

export default Ecart
