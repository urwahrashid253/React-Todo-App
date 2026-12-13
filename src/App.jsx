import { useState, useEffect } from 'react';
import Header from './components/Header';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';

function App() {

    const [tasks, setTasks] = useState([]);
    const [task, setTask] = useState('');

    // Load tasks from Local Storage
    useEffect(() => {
        const savedTasks = localStorage.getItem('tasks');

        if (savedTasks) {
            setTasks(JSON.parse(savedTasks));
        }
    }, []);

    // Save tasks whenever they change
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    // Add new task
    const addTask = (e) => {
        e.preventDefault();

        if (task.trim() === '') return;

        const newTask = {
            id: Date.now(),
            text: task,
            completed: false
        };

        setTasks([...tasks, newTask]);
        setTask('');
    };

    // Complete or undo task
    const toggleTask = (id) => {
        setTasks(tasks.map((item) =>
            item.id === id
                ? { ...item, completed: !item.completed }
                : item
        ));
    };

    // Delete task
    const deleteTask = (id) => {
        setTasks(tasks.filter((item) => item.id !== id));
    };

    return (
        <div className="app-container">

            <Header />

            <TodoForm
                task={task}
                setTask={setTask}
                addTask={addTask}
            />

            <h2>My Tasks</h2>

            {tasks.length === 0 ? (
                <p className="empty-message">No tasks yet!</p>
            ) : (
                <ul>
                    {tasks.map((item) => (
                        <TodoItem
                            key={item.id}
                            item={item}
                            toggleTask={toggleTask}
                            deleteTask={deleteTask}
                        />
                    ))}
                </ul>
            )}

        </div>
    );
}

export default App;