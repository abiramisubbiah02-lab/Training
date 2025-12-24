import { useState } from "react";

function Numadd() {
  const [numa, setNuma] = useState();
  const [numb, setNumb] = useState();
  const [res, setRes] = useState();

  function handlesubmit() {
    let adds = numa + numb;
    setRes(adds);
  }

  return (
    <div>
      <input
        type="number"
        onChange={(e) => setNuma(Number(e.target.value))}
        value={numa}
      />

      <input
        type="number"
        onChange={(e) => setNumb(Number(e.target.value))}
        value={numb}
      />

      <button onClick={handlesubmit}>Submit</button>
      <p>Result: {res}</p>
    </div>
  );
}

export default Numadd;

// import React, { useState, useEffect } from 'react';

// const NumAdd = () => {
//   const [a, setA] = useState(0);
//   const [b, setB] = useState(0);
//   const [sum, setSum] = useState(0);

//   useEffect(() => {
//     setSum(a + b);
//   }, [a, b]); // runs when a or b changes

//   return (
//     <>
//       <input type="number" onChange={(e) => setA(+e.target.value)} />
//       <input type="number" onChange={(e) => setB(+e.target.value)} />
//       <p>Sum: {sum}</p>
//     </>
//   );
// };

// export default NumAdd;
