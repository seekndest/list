import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoItem from "./components/TodoItem";

function App() {
  const [items, setItems] = useState([]);

  const addItem = (text) => {
    setItems([...items, {id: Date.now(), text, completed: false}]);
  };

  function deleteItem(id) {
    const newItems = setItems((prevItems) => prevItems.filter((item) => item.id !== id))
  };

  function toggleComplete(id) {
  setItems((prevItems) => 
    prevItems.map((item) => 
      item.id === id ? { ...item, completed: !item.completed } : item
    )
  );
}
  return (
    <div className="App">
      <TodoForm add={addItem}></TodoForm>
      <TodoList toggleComplete={toggleComplete} items={items} deleteItem={deleteItem}></TodoList>
    </div>
  );
}

export default App;
