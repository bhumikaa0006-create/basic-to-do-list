type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: number) => void;
};

export default function TodoItem({
  todo,
  onToggle,
}: TodoItemProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-200">
      
      <p
        className={
          todo.completed
            ? "text-sm text-gray-400 line-through"
            : "text-sm text-gray-800"
        }
      >
        {todo.title}
      </p>

      <button
        onClick={() => onToggle(todo.id)}
        className="text-sm text-gray-500 hover:text-gray-900"
      >
        {todo.completed ? "Undo" : "Done"}
      </button>

    </div>
  );
}