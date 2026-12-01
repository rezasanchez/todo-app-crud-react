import { useEffect, useState } from "react";
import type { Todo, TodoFilterType } from "./types/todo";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoSearch from "./components/TodoSearch";
import TodoFilter from "./components/TodoFilter";

function App() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<TodoFilterType>("all");

  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      return JSON.parse(savedTodos) as Todo[];
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleTodo = (title: string) => {
    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        title,
        completed: false,
        createdAt: new Date().toISOString(),
      },
    ]);
  };

  const handleDeleteTodo = (id: number) => {
    setTodos((prevTodos) => prevTodos.filter((prev) => prev.id !== id));
  };

  const handleToggleTodo = (id: number) => {
    setTodos((prevUpdate) =>
      prevUpdate.map((prev) =>
        prev.id === id ? { ...prev, completed: !prev.completed } : prev,
      ),
    );
  };

  const handleEditTodo = (id: number, title: string) => {
    setTodos((prevUpdate) =>
      prevUpdate.map((prev) => (prev.id === id ? { ...prev, title } : prev)),
    );
  };

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch = todo.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesFilter =
      filter === "all"
        ? true
        : filter === "active"
          ? !todo.completed
          : todo.completed;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen flex flex-col gap-10 items-center justify-center bg-slate-100 pt-3 pb-3">
      <h1 className="text-6xl font-bold text-slate-900">Todo Application</h1>
      <TodoSearch search={search} onSearchChange={setSearch} />

      <TodoFilter filter={filter} onFilterChange={setFilter} />

      <TodoForm onAddTodo={handleTodo} />
      <TodoList
        todos={filteredTodos}
        onDeleteTodo={handleDeleteTodo}
        onToggleTodo={handleToggleTodo}
        onEditTodo={handleEditTodo}
      />
    </div>
  );
}

export default App;
