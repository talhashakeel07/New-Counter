import React, {useState} from 'react'

function UseStates() {
  const [text,setText] = useState("Talha")
  
  function changetext () {
    setText("Ali")
    if(text==="Talha"){
      setText("Ali")
    }else {
        setText("Talha")
      }

    }


  return (
    <div style={{textAlign : 'center'}}>
      <h1>UseStates</h1>
      <h1>{text}</h1>
      <button onClick={changetext}>Click</button>
      
   
    </div>
  )
}
export default UseStates
