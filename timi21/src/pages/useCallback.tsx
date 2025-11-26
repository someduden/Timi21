import React, { useCallback, useState } from "react";

const TodoList = React.memo(function TodoList({
  items,
  onAddItem,
}: {
  items: string[];
  onAddItem: () => void;
}) {
  console.log("TodoList rendered"); // nice to show in dev tools console
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "1rem",
        borderRadius: "0.5rem",
      }}
    >
      <h4>Todo List</h4>
      <ul>
        {items.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
      <button onClick={onAddItem}>Add item</button>
    </div>
  );
});

export default function UseCallbackPage() {

    const [count, setCount] = useState(0)
    const [todos, setTodos] = useState(["Learn hooks"])
    
    const handleAddItem = useCallback(() => {
        setTodos((prev) => [...prev, `New item ${prev.length +1}`])
    }, [])
    return (
        <div>
            <h3>Æfing 1: Callback</h3>
            <p>Counter: {count}</p>
            <button onClick={() => setCount((c) => c + 1)}>Bæta +1</button>
            <TodoList items={todos} onAddItem={handleAddItem} />
        </div>
    )
}