import TodoItem from "./todoitem";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: number) => void;
};

export default function TodoList({
  todos,
  onToggle,
}: TodoListProps) {
  if (todos.length === 0) {
    return (
      <p className="text-sm text-gray-400 py-6">
        No tasks yet.
      </p>
    );
  }

  return (
    <div>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}