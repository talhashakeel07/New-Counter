import React,{useState} from 'react'
import "./Counter.css"
function Counter() {
    const [value,setvalue] = useState(1)
  return (
    <div className="card">

        <h1>Counter</h1>
      <h1>{value}</h1>
      <div className="btn">
      <button onClick={()=>setvalue(value+1)} >Increment</button>
      <button onClick={()=>setvalue(1)} >Reset</button>
      <button onClick={()=>{
          if (value===1){
              alert("You've reached the minimum limit")
              setvalue(1)
            }
            else{
                setvalue(value-1)
            }
            
        }} >Decrement</button>
        </div>
        </div>
   
  )
}

export default Counter
