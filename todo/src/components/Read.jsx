const Read = ({ todos, settodos }) => {
  const completeTask = (id) => {
    settodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isComplete: !todo.isComplete } : todo
      )
    );
  };

  const deleteTask = (id) => {
    // Mark todo as deleted instead of removing
    settodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isDeleted: true } : todo
      )
    );
  };

  return (
    <div className="p-5 m-5 ml-20">
      <h2 className="text-2xl font-bold mb-3">Remaining Todos</h2>
      {todos.filter(todo => !todo.isDeleted).length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        todos
          .filter(todo => !todo.isDeleted)
          .map((todo) => (
            <div
              key={todo.id}
              className="flex gap-3 items-center mb-2 bg-gray-100 p-2 rounded"
            >
              <p
                className={`flex-1 ${
                  todo.isComplete ? "line-through text-gray-500" : ""
                }`}
              >
                {todo.title}
              </p>
              <button
                onClick={() => completeTask(todo.id)}
                className="bg-green-500 text-white px-2 cursor-pointer py-1 rounded"
              >
                {todo.isComplete ? "Undo" : "Complete"}
              </button>
              <button
                onClick={() => deleteTask(todo.id)}
                className="bg-red-500 text-white px-2 py-1 cursor-pointer rounded"
              >
                Delete
              </button>
            </div>
          ))
      )}
    </div>
  );
};

export default Read;
