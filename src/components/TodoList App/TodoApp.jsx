import { useEffect, useState } from "react";
import FilterControl from "./FilterControl";
import TodoItem from "./TodoItem";
import "./Todos.css";

const TodoApp = () => {
    const [task, setTask] = useState("");
    const [priority, setPriority] = useState("");
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState("All");

    useEffect(() => {
        const savedData = JSON.parse(localStorage.getItem("tasks"));
        if (savedData) setTasks(savedData);    
    },[]);

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (event) => {
        event.preventDefault();
        if (!task.trim()) return;

        const newTask = {
            id: Date.now(),
            text: task,
            completed: false,
            priority: priority
        };
        
        setTasks(prev => [...prev, newTask]);
        setTask("");
        setPriority("Medium");
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter((t) => t.id !== id));
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: 
        !t.completed } : t));
    };

    const filterTasks = tasks.filter((t) => {
        if (filter === "Active") return !t.completed;
        if (filter === "Completed") return t.completed;
        return true;
    });

    return (
        <div className="todo-container">
            <h1 className="todo-title">
                TodoList App
            </h1>
            <form className="todo-form" onSubmit={addTask}>

                <input 
                 type="text"
                 value={task} 
                 onChange={(e) => setTask(e.target.value)} 
                 className="input-box"
                 placeholder="Enter Task Name..." />

                <select value={priority} onChange={(e) => 
                setPriority(e.target.value)} className="select">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>

                <button className="add-btn" type="submit">Add Task</button>
            </form>

            <FilterControl filter={filter} setFilter={setFilter} />
            <ul>
                {filterTasks.map((t) => (
                     <TodoItem
                       key={t.id}
                       task={t}
                       deleteTask={deleteTask}
                       toggleTask={toggleTask}
                     />
                ))}
                
            </ul>
        </div>
    );
};


export default TodoApp
