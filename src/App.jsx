import { useState } from "react";
import "./App.css";
import TaskList from "./TaskList";
import "./App.css"


export default function App() {
 const [text,setText]=useState("");

 const [tasks,setTask]=useState([]);

 function handleAddTask(){
  if(text.trim()==="")return;

  setTask([...tasks,text]);

  setText("");
 }



  return (
<>
<div className="app">
  <div className="card">
    <h1 className="title">Mini Task List</h1>
    <p className="subtitle">Add a few things you want</p>
    <div className="input-row">
      <input type="text" placeholder="Write a task..." value={text} onChange={(e)=>setText(e.target.value)} />
      <button onClick={handleAddTask}>Add</button>
    </div>
    <TaskList tasks={tasks}/>
  </div>
</div>
</>
  )


}