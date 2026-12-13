function TodoItem({ item, toggleTask, deleteTask }) {

    return (
        <li>
            <span
                style={{
                    textDecoration: item.completed ? 'line-through' : 'none'
                }}
            >
                {item.text}
            </span>

            <div>
                <button onClick={() => toggleTask(item.id)}>
                    {item.completed ? 'Undo' : 'Complete'}
                </button>

                <button onClick={() => deleteTask(item.id)}>
                    Delete
                </button>
            </div>
        </li>
    );
}

export default TodoItem;