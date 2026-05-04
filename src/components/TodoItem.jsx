function TodoItem({ item, onDelete }) {
    return (
        <div>
        <li>{item.text}</li>
        <button onClick={() => onDelete(item.id)}>Удалить</button>
        </div>
    )
}

export default TodoItem