import { IoChevronBackOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";


const Complete = ({ todos }) => {
    const completedTodos = todos.filter(todo => todo.isComplete);

    const Navigate = useNavigate();

    return (
        <>
        <div className="flex justify-end m-4 ">
            <button onClick={() => Navigate(-1)} className= "flex justify-center items-center bg-black mr-0  m-5 p-1 size-5 h-10 w-10 rounded text-amber-50 cursor-pointer hover:bg-gray-800 transition-colors hover:active:scale-95 ">
                <IoChevronBackOutline className="text-3xl " />
            </button>
        </div>
            <div className="p-5 m-5">
                <h2 className="text-3xl font-bold mb-4">Completed Tasks</h2>
                {completedTodos.length === 0 ? (
                    <p>No completed tasks yet!</p>
                ) : (
                    <ol className="ml-6 list-decimal">
                        {completedTodos.map(todo => (
                            <li key={todo.id} className="text-lg mb-1">{todo.title}</li>
                        ))}
                    </ol>
                )}
            </div>
        </>
    );
};

export default Complete; // ✅ default export
