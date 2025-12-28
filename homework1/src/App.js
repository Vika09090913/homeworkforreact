import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const savedText = localStorage.getItem('todos');
    if (savedText) {
      const savedArray = JSON.parse(savedText);
      setTodos(savedArray);
    } else {
      const firstList = [{ text: 'Finish work', completed: false }];
      setTodos(firstList);
      localStorage.setItem('todos', JSON.stringify(firstList));
    }
  }, []);

  useEffect(() => {
    const textToSave = JSON.stringify(todos);
    localStorage.setItem('todos', textToSave);
  }, [todos]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const newText = inputValue.trim();
    if (newText !== '') {
      const newTodo = { text: newText, completed: false };
      const updatedTodos = [...todos, newTodo];
      setTodos(updatedTodos);
      setInputValue('');
    }
  };

  const toggleTodo = (index) => {
    const updatedTodos = [];
    for (let i = 0; i < todos.length; i++) {
      if (i === index) {
        updatedTodos.push({
          text: todos[i].text,
          completed: !todos[i].completed
        });
      } else {
        updatedTodos.push(todos[i]);
      }
    }
    setTodos(updatedTodos);
  };

  const deleteTodo = (index) => {
    const updatedTodos = [];
    for (let i = 0; i < todos.length; i++) {
      if (i !== index) {
        updatedTodos.push(todos[i]);
      }
    }
    setTodos(updatedTodos);
  };

  return (
    <div className="wrapper">
      <h1>Done & Dusted</h1>
      <p>Rêve et Réso</p>
      <form onSubmit={handleSubmit}>
        <input
          id="todo-input"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="write a task and hit  the button `enter` to add"
          autoComplete="off"
        />
        <button id="add-button" type="submit">+</button>
      </form>

      <ul id="todo-list">
        {todos.map((todo, index) => (
          <li key={index} className="todo">
            <input
              type="checkbox"
              id={`todo-${index}`}
              checked={todo.completed}
              onChange={() => toggleTodo(index)}
            />
            <label className="custom-checkbox" htmlFor={`todo-${index}`}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="25" fill="none" stroke="green" strokeWidth="3">
                <polyline points="4,12 9,17 20,6" />
              </svg>
            </label>
            <label
              className="todo-text"
              htmlFor={`todo-${index}`}
              style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
            >
              {todo.text}
            </label>
            <button
              className="delete-button"
              aria-label="Delete task"
              onClick={() => deleteTodo(index)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              </svg>
            </button>
          </li>
        ))}
      </ul>

      <div className="header-image">
        <img
          src="https://i.pinimg.com/1200x/79/b7/87/79b787de66a70441aaf1df0fdfc1567a.jpg"
          alt="Cozy floral illustration"
        />
      </div>
    </div>
  );
}

export default App;