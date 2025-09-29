import { IoChevronBackOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const Deleted = ({ todos }) => {
  const navigate = useNavigate();

  // Filter tasks marked as deleted
  const deletedTodos = todos.filter((todo) => todo.isDeleted);

  return (
    <>
      {/* Back Button */}
      <div className="flex justify-end m-4">
        <button
          onClick={() => navigate(-1)}
          className="flex justify-center items-center bg-black m-5 p-1 h-10 w-10 rounded text-amber-50 cursor-pointer hover:bg-gray-800 active:scale-95 transition-all"
        >
          <IoChevronBackOutline className="text-3xl" />
        </button>
      </div>

      {/* Deleted Tasks List */}
      <div className="p-5 m-5">
        <h2 className="text-3xl font-bold mb-4">Deleted Tasks</h2>
        {deletedTodos.length > 0 ? (
          <ol className="ml-6 list-decimal">
            {deletedTodos.map((todo) => (
              <li key={todo.id} className="text-lg mb-1 line-through text-gray-500">
                {todo.title}
              </li>
            ))}
          </ol>
        ) : (
          <p>No deleted tasks yet!</p>
        )}
      </div>
    </>
  );
};

export default Deleted;
