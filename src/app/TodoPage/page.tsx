"use client";
import { useEffect, useState } from "react";
import "./page.css";

export default function HomePage() {
    const [todos, setTodos] = useState([]);
    const [text, setText] = useState("");
    const [image, setImage] = useState(null);

    const [editingIndex, setEditingIndex] = useState(null);
    const [editText, setEditText] = useState("");
    const [editImage, setEditImage] = useState(null);


    useEffect(() => {
        fetch("/api/todos")
            .then((res) => res.json())
            .then((data) => setTodos(data));
    }, []);

    async function saveTodos(updated) {
        setTodos(updated);
        await fetch("/api/todos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updated),
        });
    }


    function handleImage(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            setImage(reader.result);
        };
        reader.readAsDataURL(file);
    }

    function addTodo() {
        if (text.trim() === "") return;

        const newTodo = {
            text: text.trim(),
            image: image,
        };

        saveTodos([...todos, newTodo]);
        setText("");
        setImage(null);
    }

    function toggleDone(index) {
        const updated = [...todos];
        updated[index].done = !updated[index].done;
        saveTodos(updated);
    }

    function editTodo(index) {
        setEditingIndex(index);
        setEditText(todos[index].text);
        setEditImage(todos[index].image);
    }

    function handleEditImage(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => {
            setEditImage(reader.result);
        };
        reader.readAsDataURL(file);
    }

    function saveEdit(index) {
        if (editText.trim() === "") return;

        const updated = [...todos];
        updated[index] = {
            ...updated[index],
            text: editText.trim(),
            image: editImage,
        };

        saveTodos(updated);
        setEditingIndex(null);
    }

    function cancelEdit() {
        setEditingIndex(null);
        setEditText("");
        setEditImage(null);
    }

    function deleteTodo(index) {
        const updated = todos.filter((_, i) => i !== index);
        saveTodos(updated);
    }

    return (
        <div className="todo">
            <h1>Todo List</h1>

            <div className="input-group">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Nhập công việc..."
                />

                <input type="file" accept="image/*" onChange={handleImage} />

                <button onClick={addTodo}>Thêm</button>
            </div>

            <ul>
                {todos.map((todo, index) => (
                    <li key={index}>
                        {editingIndex === index ? (
                            <div className="edit-mode">
                                <input className="edit-input"
                                    type="text"
                                    value={editText}
                                    onChange={(e) => setEditText(e.target.value)}
                                />

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleEditImage}
                                />

                                {editImage && <img src={editImage} alt="preview" />}

                                <div className="actions">
                                    <button onClick={() => saveEdit(index)}>Lưu</button>
                                    <button onClick={cancelEdit}>Hủy</button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="todo-content">
                                    <span
                                        className={todo.done ? "done" : ""}
                                        onClick={() => toggleDone(index)}
                                    >
                                        {todo.text}
                                    </span>

                                    {todo.image && <img src={todo.image} alt="todo" />}
                                </div>

                                <div className="actions">
                                    <button onClick={() => editTodo(index)}>Sửa</button>
                                    <button onClick={() => deleteTodo(index)}>Xóa</button>
                                </div>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}