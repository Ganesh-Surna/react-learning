import './App.css'
import { Fragment } from 'react'

function App() {
  const arr = [
    {id: 1, name: "apple", price: 100, packages : ["1kg", "2kg", "3kg"]},
    {id: 2, name: "banana", price: 200, packages : ["1kg", "2kg", "3kg"]},
    {id: 3, name: "cherry", price: 300, packages : ["1kg", "2kg", "3kg"]},
    {id: 4, name: "mango", price: 400, packages : ["1kg", "2kg", "3kg"]},
  ]

  return (
   <ul>
    {arr.map((item, i)=>{
      const {id, name, price, packages} = item;

      return (
        <li>
            <h2 key={id}>{name} - {price}</h2>
            <div>
              {packages.map((p, i)=>{
                return (
                  <li key={i}>{p}</li>
                )
              })}
            </div>
        </li>
      )
    })}
   </ul>
  )
}

export default App
