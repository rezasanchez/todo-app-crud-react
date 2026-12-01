type TodoSearchProps = {
  search: string;
  onSearchChange: (value: string) => void;
};

const TodoSearch = ({ search, onSearchChange }: TodoSearchProps) => {
  return (
    <div>
      <input
        className="mt-6 rounded-lg bg-white px-5 py-2 border-2 border-blue-700 text-blue-700 hover:bg-slate-100 focus:outline-none"
        type="text"
        value={search}
        placeholder="Search your Todo"
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
};

export default TodoSearch;
