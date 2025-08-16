import {useState} from "react";
import * as React from "react";

type Props = {
    onAdd: (title: string) => void
}

export default function TodoInput({onAdd}: Props) {
    const [text, setText] = useState('');

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter' && text.trim()) {
            onAdd(text.trim());
            setText('');
        }
    }

    return (
        <input
            className='todo-input'
            placeholder='What needs to be done?'
            value={text}
            onChange={event => setText(event.target.value)}
            onKeyDown={handleKeyDown}
        />
    )
}