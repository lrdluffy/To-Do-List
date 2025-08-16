import type {Todo} from "../types/Todo.ts";
import {useState} from "react";

type Props = {
    todo: Todo,
    onToggle: (id: string) => void,
    onDelete: (id: string) => void,
    onEdit: (id: string, title: string) => void
}

export default function TodoItem({todo, onToggle, onDelete, onEdit}: Props) {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(todo.title);

    const handleSave = () => {
        const trimmed = draft.trim();
        if (trimmed) {
            onEdit(todo.id, trimmed);
        } else {
            onDelete(todo.id);
        }
        setEditing(false);
    }

    return (
      <li className='todo-item'>
          <input
            type='checkbox'
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
          />
          {editing ? (
              <input
                autoFocus
                value={draft}
                onChange={event => setDraft(event.target.value)}
                onBlur={handleSave}
                onKeyDown={event => {
                    if (event.key === 'Enter') handleSave();
                    if (event.key === 'Escapr') setEditing(false);
                }}
              />
          ) : (
              <span
                className={todo.completed ? 'completed' : ''}
                onDoubleClick={() => setEditing(true)}
              >
                  {todo.title}
              </span>
          )
          }
          <button onClick={() => onDelete(todo.id)}>x</button>
      </li>
    );
}