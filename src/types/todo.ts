export type Todo = {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
};

export type TodoFilterType = "all" | "active" | "completed";
