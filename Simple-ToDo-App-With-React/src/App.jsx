import "./App.scss";
import { useState, useEffect } from "react";

import { FaTasks } from "react-icons/fa";

import TodoForm from "./components/TodoForm";
import SearchBar from "./components/SearchBar";
import TodoCard from "./components/TodoCard";

function App() {
  const [task, setTask] = useState("");
  const [search, setSearch] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const savedTodos =
      JSON.parse(
        localStorage.getItem("todos")
      ) || [];

    setTodos(savedTodos);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "todos",
      JSON.stringify(todos)
    );
  }, [todos]);

  const addTask = (e) => {
    e.preventDefault();

    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
      createdAt:
        new Date().toLocaleString(),
    };

    setTodos([newTask, ...todos]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTodos(
      todos.filter(
        (todo) => todo.id !== id
      )
    );
  };

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed:
                !todo.completed,
            }
          : todo
      )
    );
  };

  const filteredTodos = todos.filter(
    (todo) =>
      todo.text
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
  );

  return (
    <div className="app">
      <div className="container">

        <h1>
          <FaTasks />
          My Todo App
        </h1>

        <TodoForm
          task={task}
          setTask={setTask}
          addTask={addTask}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <div className="stats">
          Total Tasks:
          <span>
            {todos.length}
          </span>
        </div>

        <div className="todoList">

          {filteredTodos.length === 0 ? (
            <div className="empty">
              No Tasks Found
            </div>
          ) : (
            filteredTodos.map(
              (todo) => (
                <TodoCard
                  key={todo.id}
                  todo={todo}
                  toggleComplete={
                    toggleComplete
                  }
                  deleteTask={
                    deleteTask
                  }
                />
              )
            )
          )}

        </div>

      </div>
    </div>
  );
}

export default App;