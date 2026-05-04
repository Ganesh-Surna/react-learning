import React, { useState } from "react";

function Counter(){
  // const arr = useState(0);
  // const count = arr[0];
  // const setCount = arr[1];
  const [count, setCount] = useState(0);

  function handleIncrement(){
    // count = count + 1; // ❌ Do not update the state directly
    // setCount(count + 1); // 0+1 = 1
    // console.log(count); // 0 -----> WHY not 1?

    setCount((prevCount)=>{
      const newCount = prevCount + 1;
      console.log(newCount); // 1 ----->
      return newCount;
    })
    console.log(count); // Still 0 -----> WHY not 1?
  }

  return (
    <>
      <h1>{count}</h1>
      
      <button onClick={(e)=>{
        handleIncrement();
      }}>Increment</button>
    </>
  )
}

export default Counter;