import type { TodoFilterType } from "../types/todo";

type TodoFilterProps = {
  filter: TodoFilterType;
  onFilterChange: (filter: TodoFilterType) => void;
};

const TodoFilter = ({ onFilterChange }: TodoFilterProps) => {
  return (
    <div className="flex gap-3">
      <button
        className="mt-6 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        onClick={() => onFilterChange("all")}
      >
        All
      </button>
      <button
        className="mt-6 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        onClick={() => onFilterChange("active")}
      >
        Active
      </button>
      <button
        className="mt-6 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        onClick={() => onFilterChange("completed")}
      >
        Completed
      </button>
    </div>
  );
};

export default TodoFilter;
