import {useState} from 'react';
import './App.css';
import TaskItem from "./components/TaskItem";

function App() {
  const [newTask,setNewTask] = useState("");
  const [myTasks,setMyTasks]=useState(["Writing Notes","Reading Book","Attending an Event"])
  const [completedTasks,setCompletedTasks] = useState([])
  function handleInput(e){
    let newValue=e.target.value;
    setNewTask(newValue);
   
    
  }
  function addTask() {
  if (newTask.trim() === "") return;

  setMyTasks(prev => [...prev, newTask]);
  setNewTask("");
}
  function deleteTask(taskName){
    let afterDelete = myTasks.filter(x=>x!==taskName);
    setMyTasks(afterDelete);
  }   

  function completedTask(taskName) {
  setCompletedTasks(prev => [...prev, taskName]);
  setMyTasks(prev => prev.filter(task => task !== taskName));
}
 function deleteCompleteTask(taskName) {
  setCompletedTasks(prev =>
    prev.filter(task => task !== taskName)
  );
} 
  return (
    <div className="main-body d-flex justify-content-center align-items-center">
      <div className="todo-body">
      <h1>My ToDo List</h1>
      <div>
        <div className="todo-task">
            <div className="form-floating w-75">
            <label htmlFor="alwaysFloatingInput">Enter ToDo Task</label>
            <input type="text" className="form-control" id="alwaysFloatingInput" placeholder="task.."onChange={(e)=>{handleInput(e)}}value={newTask}/>
            </div>       
            <button className='btn btn-sm 'id="add-btn"onClick={()=>{addTask()}}>Add</button>
            </div>
        <ul className="task-list">
          {
            myTasks.map((task,index)=> <TaskItem taskName={task}key={index} deleteTask={deleteTask}completedTask={completedTask} deleteCompleteTask={deleteCompleteTask}/>)
          }
       </ul>
       <h1>Completed Tasks</h1>
      <ul className="task-list">
         {completedTasks.map((task, index) => ( <TaskItem key={index} taskName={task}
      deleteCompleteTask={deleteCompleteTask}/>
           ))}
      </ul>   
         </div>
      </div>
    </div>
  );
}

export default App;
