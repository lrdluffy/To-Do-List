export type Todo = {
    id: string,
    title: string,
    completed: boolean,
    createdAt: string,
    updatedAt?: string,
    dueAt?: string,
    priority?: 'low' | 'medium' | 'high',
    tags?: string[]
}