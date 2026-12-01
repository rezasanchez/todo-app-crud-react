import type { Todo } from "../types/todo";
import TodoItem from "./TodoItem";

type TodoProps = {
  todos: Todo[];
  onDeleteTodo: (id: number) => void;
  onToggleTodo: (id: number) => void;
  onEditTodo: (id: number, title: string) => void;
};

const TodoList = ({
  todos,
  onDeleteTodo,
  onToggleTodo,
  onEditTodo,
}: TodoProps) => {
  return (
    <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-4">
      {todos.length === 0 ? (
        <p className="col-span-full text-center">No Todos Yet</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDeleteTodo={onDeleteTodo}
            onToggleTodo={onToggleTodo}
            onEditTodo={onEditTodo}
          />
        ))
      )}
    </div>
  );
};

export default TodoList;
