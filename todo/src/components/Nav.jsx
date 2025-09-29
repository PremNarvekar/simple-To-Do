import { MdDelete } from "react-icons/md";
import { ImCheckmark2 } from "react-icons/im";
import { NavLink } from "react-router-dom";



const Nav = () => {
  return (
    <nav className="bg-amber-100 w-60 h-screen p-5 font-mono">
      <h1 className="text-2xl font-bold mb-40">Menu</h1>
      

      <div className="flex flex-col gap-10 text-xl">
        <NavLink
          to="/completed"
          className={({ isActive }) =>
            `flex items-center gap-2 py-1 px-5 rounded-lg font-semibold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all duration-150 ${
              isActive
                ? "bg-black text-red-500"
                : "bg-black text-amber-50 hover:text-gray-300"
            }`
          }
        >
          <ImCheckmark2 /> Completed Tasks
        </NavLink>

        <NavLink
          to="/deleted"
          className={({ isActive }) =>
            `flex items-center gap-2 py-1 px-5 rounded-lg font-semibold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all duration-150 ${
              isActive
                ? "bg-black text-red-500"
                : "bg-black text-amber-50 hover:text-gray-300"
            }`
          }
        >
          <MdDelete /> Deleted Tasks
        </NavLink>
      </div>
    </nav>
  );
};

export default Nav;
