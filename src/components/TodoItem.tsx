import { useState } from "react";
import type { Todo } from "../types/todo";

type TodoItemProps = {
  todo: Todo;
  onDeleteTodo: (id: number) => void;
  onToggleTodo: (id: number) => void;
  onEditTodo: (id: number, title: string) => void;
};

const TodoItem = ({
  todo,
  onDeleteTodo,
  onToggleTodo,
  onEditTodo,
}: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const handleSave = () => {
    if (!editTitle.trim()) {
      return;
    }

    onEditTodo(todo.id, editTitle.trim());
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setIsEditing(false);
  };

  return (
    <div className="rounded-xl bg-white p-8 shadow-xl">
      <div className="flex items-center gap-3">
        {isEditing ? (
          <div className="flex flex-col">
            <input
              className="border-2 border-blue-700 rounded-lg bg-white px-5 py-2 text-blue-700 hover:bg-slate-100 focus:outline-none"
              type="text"
              value={editTitle}
              onChange={(event) => setEditTitle(event.target.value)}
            />
            <div className="flex gap-3">
              <button
                className="mt-6 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                onClick={handleSave}
              >
                Save
              </button>
              <button
                className="mt-6 rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            <input
              className="h-5 w-5 cursor-pointer accent-blue-600 focus:ring-2 focus:ring-blue-300"
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggleTodo(todo.id)}
            />
            <h1
              className={`text-lg transition-colors ${todo.completed ? "line-through text-slate-400" : "text-blue-700"}`}
            >
              {todo.title}
            </h1>
          </>
        )}
      </div>
      <div className={`${!isEditing ? "flex gap-3" : "hidden"}`}>
        <button
          className="mt-6 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>
        <button
          className="mt-6 rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700"
          onClick={() => onDeleteTodo(todo.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
