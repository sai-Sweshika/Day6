import React, { useReducer, useEffect, useCallback, useMemo, useState } from "react";
import TodoForm from "./Components/TodoForm";
import TodoList from "./Components/ToDoList";
import "./Components/Todo.css"
import todo_icon from "../src/assets/todo_icon.png"
import tick from "../src/assets/tick.png"
import not_tick from "../src/assets/not_tick.png"


const todoReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TODO":
      return [...state, { id: Date.now(), text: action.payload, completed: false }];
    case "TOGGLE_TODO":
      return state.map(todo =>
        todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
      );
    case "DELETE_TODO":
      return state.filter(todo => todo.id !== action.payload);
    default:
      return state;
  }
};

const App = () => {
  const [todos, dispatch] = useReducer(todoReducer, [], () => {
    const localData = localStorage.getItem("todos");
    return localData ? JSON.parse(localData) : [];
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = useCallback((text) => {
    if (text.trim() === "") return;
    dispatch({ type: "ADD_TODO", payload: text });
  }, []);

  const toggleTodo = useCallback((id) => {
    dispatch({ type: "TOGGLE_TODO", payload: id });
  }, []);

  const deleteTodo = useCallback((id) => {
    dispatch({ type: "DELETE_TODO", payload: id });
  }, []);

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case "completed":
        return todos.filter(todo => todo.completed);
      case "pending":
        return todos.filter(todo => !todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const completedCount = todos.filter(todo => todo.completed).length;
  const pendingCount = todos.filter(todo => !todo.completed).length;

  return (
    <div className="app-container">
      <div className="todo-card">
        <h1 className="title" > <img src={todo_icon} alt="" height={30} width={30} />My To-Do App</h1>


        <div className="task-stats">
          <span className="completed">Completed: {completedCount}</span>
          <span className="pending">Pending: {pendingCount}</span>
        </div>



        <TodoForm addTodo={addTodo} />


        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === "all" ? "active-all" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={`filter-btn ${filter === "completed" ? "active-completed" : ""}`}
            onClick={() => setFilter("completed")}
          >
            <img src={tick} height={10} width={10}/>Completed
          </button>
          <button
            className={`filter-btn ${filter === "pending" ? "active-pending" : ""}`}
            onClick={() => setFilter("pending")}
          >
          <img src={not_tick} height={10} width={10} /> Pending
          </button>
        </div>

        <TodoList todos={filteredTodos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
      </div>
    </div>
  );
};

export default App;
