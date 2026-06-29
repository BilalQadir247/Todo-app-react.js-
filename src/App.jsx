import { useState } from 'react'
import './App.css'

function App() {
  let [AllTask,setAlltask] = useState([])
  let getInputValue = (event) =>{
     event.preventDefault()
     let taskInput = event.target.task.value;
    if (!AllTask.includes(taskInput)) {
      let finalTask = [...AllTask,taskInput] 
      setAlltask(finalTask)
    }else{
      alert("Ya phel se task ha")
    }
    console.log(AllTask)
  }

  let getTask = AllTask.map((value,index)=>{
         return(
                  <TaskItem value={value} AllTask={AllTask} setAlltask={setAlltask} index={index}/>
          )
  })
  return (
    <>
      <h1 className="heading">Todo-app</h1>
      <form className="input-section" onSubmit={getInputValue}>
         <input type="text" name="task"/>
         <button>Save</button>
      </form>
      <ul className="task-item">
       {getTask}
      </ul>
    </>
  )
}

export default App


function TaskItem({value,AllTask,setAlltask,index}) {
   let [status,setstatus] = useState(false)

  let DeteleTask = () =>{
   let AllTasks =  AllTask.filter((element,i) => i !== index)
   setAlltask(AllTasks)
  }

  return(
   <li onClick={()=>setstatus(!status)} className={(status) ? "complete" : ""}>{index + 1} {value} <span onClick={DeteleTask}>&times;</span></li>
  )
}