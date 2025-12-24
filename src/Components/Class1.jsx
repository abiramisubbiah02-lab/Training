// import React from 'react'
// import { Navbar } from 'react-bootstrap'

// const Class1 = () => {
//     let name='Dhanuj'
//   let age=20

//   let colors=['red','orange','purple','blue','pink']
  
//   let product={
//     id:12, 
//     name:'apple',
//     price:150
//   }

//   const dateee = [
//   1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
//   11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
//   21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
//   31
// ];
//   let isShow=false


//   const patients = [
//   {
//     id: 1,
//     name: "John Doe",
//     age: 34,
//     gender: "Male",
//     diagnosis: "Hypertension"
//   },
//   {
//     id: 2,
//     name: "Jane Smith",
//     age: 28,
//     gender: "Female",
//     diagnosis: "Asthma"
//   },
//   {
//     id: 3,
//     name: "Michael Johnson",
//     age: 45,
//     gender: "Male",
//     diagnosis: "Diabetes"
//   },
//   {
//     id: 4,
//     name: "Emily Davis",
//     age: 52,
//     gender: "Female",
//     diagnosis: "Arthritis"
//   },
//   {
//     id: 5,
//     name: "David Wilson",
//     age: 39,
//     gender: "Male",
//     diagnosis: "Migraine"
//   }
// ];


// let theme='dark'
//   return (
//      <div className={theme=='dark'?'dark':'light'}>


//       <button style={{backgroundColor:colors[0]}}>{colors[0]}</button>
   

//    <p>Hello {name} name and the age is {age}</p>

//    <p>{colors}</p>

//    <p>{product.id}</p>

//    {
//     colors.map((clr)=><button style={{backgroundColor:clr}}>{clr}</button>)
//    }


// <select>

//   {
//     dateee.map((num)=><option>{num}</option>)
//   }
// </select>


// {
//   isShow && <div>

//     <h1>hey this is abirami</h1>
//   <button>Contact</button>
//     </div>
// }




// {
//   isShow ? <div>

//     <h1>hey this is abirami</h1>
//   <button>Contact</button>
//     </div> :

//     <div>

//     <h1>hey this is Thanuj</h1>
//   <button>Contact</button>
//     </div> 

// }

// {
//   isShow ? <Button>Like</Button> : <Button variant='danger'>dislike</Button>
// }

// <div style={{display:'flex',flexWrap:'wrap'}}>
//   {
//   patients.map((pobj)=><Card style={{width:'400px'}} className='m-4 p-4'>

//     <p>{pobj.name}</p>
//         <p>{pobj.gender}</p>
//         <p>{pobj.diagnosis}</p>
//         <Button>Book appointment</Button>



//   </Card>)
// }
// </div>


//     </div>
//   )
// }

// export default Class1
