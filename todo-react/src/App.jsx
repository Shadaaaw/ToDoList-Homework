import { useState, useEffect } from "react"
import TaskForm from "./Components/TaskForm"
import Filters from "./Components/Filters"
import TaskList from "./Components/TaskList"

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"))
    if (savedTasks) {
      setTasks(savedTasks)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false
    }
    setTasks([...tasks, newTask])
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed
    if (filter === "completed") return task.completed
    return true
  })

  const remainingTasks = tasks.filter(task => !task.completed).length

  return (
    <div className="app">
      <h1>To-Do List</h1>

      <TaskForm addTask={addTask} />
      <Filters filter={filter} setFilter={setFilter} />
      <TaskList
        tasks={filteredTasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />

      <p>{remainingTasks} tâche(s) restante(s)</p>
    </div>
  )
}

export default App
