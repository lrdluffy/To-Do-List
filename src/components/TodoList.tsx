import type {Todo} from "../types/Todo.ts";
import TodoItem from "./TodoItem.tsx";

type Props = {
    todos: Todo[],
    onToggle: (id: string) => void,
    onDelete: (id: string) => void,
    onEdit: (id: string, title: string) => void
}

export default function TodoList({todos, onToggle, onDelete, onEdit}: Props) {
    if (todos.length === 0) return <p className='empty'>No tasks yet 🎉</p>;

    return (
        <ul className='todo-list'>
            {todos.map((todo) => {
                return (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        onToggle={onToggle}
                        onDelete={onDelete}
                        onEdit={onEdit}
                    />
                );
            })}
        </ul>
    );
}