type TodoInputProps = {
  task: string;
  setTask: (value: string) => void;
  onAdd: () => void;
};

export default function TodoInput({
  task,
  setTask,
  onAdd,
}: TodoInputProps) {
  return (
    <div className="flex gap-2 mb-8">

      <input
        type="text"
        placeholder="Add a task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onAdd();
          }
        }}
        className="flex-1 border-b border-gray-300 bg-transparent py-2 text-sm outline-none placeholder:text-gray-400 focus:border-gray-700"
      />

      <button
        onClick={onAdd}
        className="text-sm px-4 py-2 border border-gray-300 rounded-md hover:border-gray-700 transition"
      >
        Add
      </button>

    </div>
  );
}