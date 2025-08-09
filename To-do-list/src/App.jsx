import React, { useState } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [todoList, setTodoList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const addTodo = () => {
    if (todo.trim() === "") return;
    setTodoList([
      ...todoList,
      { id: Date.now(), text: todo, completed: false },
    ]);
    setTodo("");
  };
  const toggleComplete = (id) => {
    setTodoList(
      todoList.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteTodo = (id) => {
    setTodoList(todoList.filter((item) => item.id !== id));
  };
  const startEditing = (id, currentText) => {
    setEditId(id);
    setEditText(currentText);
  };
  const saveEdit = (id) => {
    setTodoList(
      todoList.map(
        (item) => (item.id = id ? { ...item, text: editText } : item)
      )
    );
    setEditId(null);
    setEditText("");
  };

  return (
    <div className="container">
      <h1>To-Do-List</h1>
      <div className="inputbox">
        <input
          className="boxinput"
          type="text"
          placeholder="Enter Your Todo"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <button className="addbtn" onClick={addTodo}>
          Add
        </button>
      </div>
      <ul className="todolist">
        {todoList.map((item) => (
          <li
            key={item.id}
            onChange={() => toggleComplete(item.id)}
            style={{
              cursor: "pointer",
              textDecoration: item.completed ? "line-through" : "none",
              color: item.completed ? "gray" : "black",
            }}
          >
            {editId === item.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button className="savebtn" onClick={() => saveEdit(item.id)}>
                  Save
                </button>
              </>
            ) : (
              <>
                <span>{item.text}</span>
                <button
                  className="editbtn"
                  onClick={() => startEditing(item.id, item.text)}
                >
                  Edit
                </button>
              </>
            )}

            <button
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                deleteTodo(item.id);
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
