// import { useFormik } from 'formik'
// import React, { useState } from 'react'

// const Salary = () => {

//   let [ numbers , setNumbers]=useState({
//         arr: '',
   
//     result:''
//    })

 

//    const formik = useFormik({
//     initialValues : numbers,
   
// })
// function find(){
//   let small = arr[0]; 
// let high = arr[0]; 
//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < small) {
//         small = arr[i]; 
//         console.log(small);
//     }
//     for (let j = 1; j < arr.length; j++) {
//     if (arr[j] > high) {
//         high = arr[j]; 
//         console.log(high);
//     }
    
// }
// let c=high - small
//     if(c){
//        console.log("Difference is" + c)
//        break;
//     }

// }
// }
// find()
//   return (
//     <div>
//       <input placeholder='Enter Numbers' onChange={(formik.handleChange)} name='arr' value={formik.values.arr}/>
//       <button onClick={find}>Submit</button>
//       <p>{result}</p>
//     </div>
//   )
// }

// export default Salary
import React, { useState } from 'react'
import { useFormik } from 'formik'

const Salary = () => {

  const [result, setResult] = useState('')

  const formik = useFormik({
    initialValues: {
      arr: ''
    },
    onSubmit: () => {}
  })

  function find() {
    // convert string to array of numbers
    const arr = formik.values.arr.split(',').map(Number)

    if (arr.length === 0) return

    let small = arr[0]
    let high = arr[0]

    for (let i = 1; i < arr.length; i++) {
      if (arr[i] < small) small = arr[i]
      if (arr[i] > high) high = arr[i]
    }

    let c = high - small
    setResult(`Difference is ${c}`)
  }

  return (
    <div>
      <input
        placeholder="Enter numbers (e.g. 10,20,30)"
        name="arr"
        onChange={formik.handleChange}
        value={formik.values.arr}
      />
      <button onClick={find}>Submit</button>
      <p>{result}</p>
    </div>
  )
}

export default Salary
