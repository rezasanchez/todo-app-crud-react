import { useState, type FormEvent } from "react";

type TodoFormProps = {
  onAddTodo: (title: string) => void;
};

const TodoForm = ({ onAddTodo }: TodoFormProps) => {
  const [title, setTitle] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    onAddTodo(title.trim());
    setTitle("");
  };

  return (
    <div className="rounded-xl bg-white p-8 shadow-xl">
      <form onSubmit={handleSubmit} className="flex flex-col">
        <label htmlFor="title" className="text-3xl font-bold text-slate-900">
          Title
        </label>
        <input
          placeholder="Please enter a title"
          name="title"
          id="title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="mt-6 rounded-lg bg-white px-5 py-2 border-2 border-blue-700 text-blue-700 hover:bg-slate-100 focus:outline-none"
        />
        <button
          className="mt-6 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          type="submit"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default TodoForm;
