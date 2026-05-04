import { useState } from "react";

function TodoForm({ add }) {
    const [inputValue, setInputValue] = useState("");
    function handleSubmit(e) {
        e.preventDefault()
        let sub = true
        if (inputValue === "") {
            sub = false
        }
        if (sub) {
            add(inputValue)
            setInputValue("")
        }
    }
    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="da">Текст: </label>
            <input id="da" value={inputValue} onChange={(e) => setInputValue(e.target.value)}></input>
            <button>Отправить</button>
        </form>
    )
}

export default TodoForm;