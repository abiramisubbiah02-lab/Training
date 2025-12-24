import React, { useState } from 'react';

const Localstr = () => {
  let [a, setA] = useState(0);
  let [b, setB] = useState(0);

  function Addnumbers() {
    let obj = {
      add1: a,
      add2: b
    };
    let jsonForm = JSON.stringify(obj);
    localStorage.setItem('add', jsonForm);
  }

  return (
    <div>
      <input
        placeholder="Enter number"
        onChange={(e) => setA(Number(e.target.value))}
      />
      <input
        placeholder="Enter number"
        onChange={(e) => setB(Number(e.target.value))}
      />
      <p>{a + b}</p>
      <button onClick={Addnumbers}>click</button>
      <button onClick={()=>localStorage.removeItem('add')}>delete</button>
    </div>
  );
};




export default Localstr
