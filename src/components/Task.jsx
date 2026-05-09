import { useState } from "react";
import "../Task.css";

const Task = ({ task, deleteTask }) => {
  const [isComplete, setIsComplete] = useState(false);
  return (
    <div
      className={
        isComplete ? "containerTaskComplete" : "containerTask"
      }
    >
      <h2 className={isComplete ? "completed" : "notCompleted"}>
        {task.task}
      </h2>
      <button 
      className="btn-task btn-complete"
      onClick={() => 
      setIsComplete(!isComplete)}
      >
        {isComplete ? "No comprado" : "Comprado"}
      </button>
      <button 
        className="btn-task btn-delete"
        onClick={() => 
        deleteTask(task.id)}>
        Eliminar
      </button>
    </div>
  );
};

export { Task };
