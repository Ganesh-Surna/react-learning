import React , {useState} from "react";
function App(){
   const [count, setCount] = useState(0)

   function handleIncrement(){
    setCount((prevCount)=>{
      const newCount = prevCount + 1
      console.log(newCount)
      return newCount
    })
   }
   
   function handleDecremet(){
    setCount ((prevCount)=>{
      const newCount = prevCount - 1
       console.log(newCount)
       return newCount
    })
   }

   function reset(){
    setCount((prevCount)=>{
      const newCount = 0
      console.log(newCount)
      return newCount
    })
   }
  return (
    <>
       <h1>Count: {count}</h1>
        <button onClick={(e)=>{
           handleIncrement()
           }}>Increment</button>
        
        <h1>Count: {count}</h1>
        <button onClick={(e)=>{
          handleDecremet()
        }}>Decrement</button>

        <h1>Count: {count}</h1>
        <button onClick={(e)=>{
           reset()
        }}>Reset</button>
    </>
  )
}

export default App;