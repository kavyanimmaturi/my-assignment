import { FiX } from "react-icons/fi";
import "./Todos.css";


const TodoItem = ({task,deleteTask,toggleTask}) => {
  return (
    <li className={task.completed ? "done" : ""}>
        <div>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <span>{task.text}</span>
            <small className={(task.priority|| "medium").toLowerCase()}>
                {task.priority || "Medium"}   
            </small>
        </div>
          <button onClick={() => deleteTask(task.id)}><FiX size={28}/></button>
    </li>
  )
}

export default TodoItem

