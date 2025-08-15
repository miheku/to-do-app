import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { nanoid } from 'nanoid'
function App() {
  const [note, setNote] = useState([])
  function value(input){
    input = document.getElementById("input").value
    const date = new Date()
    setNote(
      prev => {
        return(
          [...prev, {id:nanoid(), text:input, checked:false, date: [date.getDate(), date.getMonth(), date.getFullYear(), 
            date.getHours(), date.getMinutes(), date.getSeconds()]}]
        )
      }
    )
    document.getElementById("input").value = ""
  }
  const noteRender = note.map(
    data => {
      return(
        <>
        <div className="container">
        {data.text?<input type="checkbox"  onClick={()=>flip(data.id)} style={{
          cursor: "pointer",
        }}/>:null}
        <p key={data.id} style={{
          textDecoration: data.checked? "line-through": "none",
        }} >{data.text}</p>
         <span style={{color:"darkgrey", marginLeft:"20px"}}>{data.date[0]}-{data.date[1]}-{data.date[2]} ({data.date[3]}:{data.date[4]}:{data.date[5]}{data.date[3]>=12?"pm":"am"})</span>
        {data.text?<button  onClick={()=>del(data.id)}>Delete</button>:null}
        </div>
        
        </>
        
      )
    }
  )
  console.log(note)
  function flip(id){
    setNote(prev => prev.map(
      note => note.id === id?
      {...note, checked: !note.checked}:
      note
    ))
  }
  function del(id){
    const index = note.findIndex(p => p.id === id)
    setNote(
      prev => prev.map(
        note => note.id === id?
        prev.splice(index, 1):note
      )
    )
  }
  // ...existing code...
return (
  <>
  
    <h1>To-do-app</h1>
    <div className="input-row">
      <input type="text" id='input' />
      <button type='button' onClick={()=>value(input)}>+</button>
    </div>
    {noteRender}
  </>
)
}

export default App
