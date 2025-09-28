import { nanoid } from "nanoid";
import { useState } from "react";

const Create = ({ todos, settodos }) => {
    const [title, settitle] = useState("");

    const SubmitHandler = (e) => {
        e.preventDefault();

        if (title.trim() === "") return; 

        const newtodo = {
            id: nanoid(),
            title: title,
            isComplete: false,
        };

        settodos([...todos, newtodo]); 
        settitle(""); 
    };

    return (
        <div className="p-5 m-5 flex flex-col item-center ml-20">
            <h2 className="text-3xl text-left  p-5 mt-5 mb-4 font-mono text-black font-bold">
                Create Today's Task
            </h2>
            <form
                className="flex gap-5 w-full max-w-mb"
                onSubmit={SubmitHandler}
            >
                <input
                    className="border border-black p-2 text-1xl rounded h-10 w-3xl focus:outline-none focus:border-blue-500"
                    onChange={(e) => settitle(e.target.value)}
                    value={title}
                    placeholder="Make Todo Here"
                    type="text"
                />
                <button
                    className="h-10 w-20 bg-blue-700 cursor-pointer rounded text-lg font-bold text-white active:scale-95 active:shadow-md"
                    type="submit"
                >
                    Add
                </button>
            </form>
        </div>
    );
};

export default Create