

const Read = ({ todos }) => {
  return (
    <div className="">
      <div className="p-5 m-5 border-gray-400 rounded-lg max-w-md ml-20">
        <h2 className="text-2xl font-mono font-bold mb-4" >Remaining Todos</h2>
        <ol className="list-decimal list-inside space-y-2 font-mono text-xl">
          {todos.map((todo) => (
            <li key={todo.id}>{todo.title}</li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default Read;
