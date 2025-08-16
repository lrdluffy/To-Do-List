import {useCallback, useState} from 'react'
import './App.css'
import useLocalStorage from "./hooks/useLocalStorage.ts";
import type {Todo} from "./types/Todo.ts";
import {generateId} from "./utils/id.ts";
import TodoInput from "./components/TodoInput.tsx";
import TodoList from "./components/TodoList.tsx";

function App() {
    const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
    const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

    const addTodo = (title: string) => {
        const newTodo: Todo = {
            id: generateId(),
            title: title,
            completed: false,
            createdAt: new Date().toISOString(),
        }
        setTodos([...todos, newTodo]);
    }

    const toggleTodo = useCallback(
        (id: string) =>
            setTodos(
                todos.map((todo) =>
                    todo.id === id
                        ? {...todo, completed: !todo.completed, updatedAt: new Date().toISOString()}
                        : todo
                )
            ), [setTodos, todos]
    )

    const deleteTodo = useCallback(
        (id: string) =>
            setTodos(
                todos.filter((todo) => todo.id !== id)
            ), [setTodos, todos]
    )

    const editTodo = useCallback(
        (id: string, title: string) =>
            setTodos(
                todos.map((todo) =>
                    todo.id === id
                        ? {...todo, title: title, updatedAt: new Date().toISOString()}
                        : todo
                )
            ), [setTodos, todos]
    )

    const filteredTodos = todos.filter((todo) =>
        filter === 'active' ? !todo.completed : filter === 'completed' ? todo.completed : true
    );

    const activeCount = todos.filter((todo) => !todo.completed).length

    return (
        <div className='app'>
            <h1>To-Do List</h1>
            <TodoInput onAdd={addTodo}/>
            <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo}/>
            <div className='footer'>
                <span>{activeCount} tasks left</span>
                <div className='filters'>
                    <button
                        onClick={() => setFilter('all')}
                        className={filter === 'all' ? 'active' : ''}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setFilter('active')}
                        className={filter === 'active' ? 'active' : ''}
                    >
                        Active
                    </button>
                    <button
                        onClick={() => setFilter('completed')}
                        className={filter === 'completed' ? 'active' : ''}
                    >
                        Completed
                    </button>
                </div>
            </div>
        </div>
    )
}

export default App
