function TodoList({ items, deleteItem }) {
    return (
        <ul>
            {items.map((item) => (
                <li key={item.id}>
                    {item.text}
                    <button onClick={() => deleteItem(item.id)}>Удалить</button>
                </li>
            ))}
        </ul>
    )
}

export default TodoList