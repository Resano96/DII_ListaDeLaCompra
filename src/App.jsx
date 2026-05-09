import { useState } from "react";
import { Task } from "./components/Task";
import { Form } from "./components/Form";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  const handlechange = (e) => {
    setTask(e.target.value);
  };

  const addTask = (e) => {
    e.preventDefault();
    if (task.trim() === "") {
      alert("No puedes agregar una tarea vacía");
      return;
    }

    const newTask = {
      id: Date.now(),
      task: task,
      completed: false,
    };

    const totalTasks = [newTask, ... tasks];
    setTasks(totalTasks);
    setTask("");
  };

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter((task) => {
      return task.id !== id;
    });
    setTasks(updatedTasks);
  };

  return (
    <>
      <h2>Lista de la compra</h2>
      <p className="task-counter">
      {tasks.length === 0 
        ? "No hay elementos en la lista" 
        : `Tienes ${tasks.length} ${tasks.length === 1 ? 'elemento' : 'elementos'}`}
    </p>

      <Form handlechange={handlechange} task={task} addTask={addTask} />
      {tasks.length>=1&&(
        <button onClick={()=>setTasks([])}>Vaciar lista</button>
      )}
      {tasks.map((task) => (
        <Task key={task.id} id={task.id} task={task} deleteTask={deleteTask} />
      ))}
    </>
  );
}

export default App;
