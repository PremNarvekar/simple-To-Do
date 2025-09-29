import { nanoid } from "nanoid";
import { useState } from "react";

const Create = ({ todos, settodos }) => {
  const [title, setTitle] = useState("");

  const SubmitHandler = (e) => {
    e.preventDefault();
    if (title.trim() === "") return;

    const newTodo = {
      id: nanoid(),
      title,
      isComplete: false,
    };

    settodos([...todos, newTodo]);
    setTitle("");
  };

  return (
    <div className="p-5 m-5 flex flex-col ml-20">
      <h2 className="text-3xl p-5 mt-5 mb-4 font-mono font-bold">
        Create Today's Task
      </h2>

      <form className="flex gap-5" onSubmit={SubmitHandler}>
        <input
          className="border border-black p-2 rounded h-10 w-80 focus:outline-none focus:border-blue-500"
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          placeholder="Make Todo Here"
          type="text"
        />
        <button
          className="h-10 w-20 bg-blue-700 rounded text-lg font-bold cursor-pointer text-white active:scale-95"
          type="submit"
        >
          Add
        </button>
      </form>
    </div>
  );
};

export default Create;
