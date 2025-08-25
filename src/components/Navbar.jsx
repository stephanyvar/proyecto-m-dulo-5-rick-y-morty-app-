import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white px-8 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">Rick & Morty App</h1>
      <ul className="flex gap-6">
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              isActive 
                ? "bg-yellow-400 text-gray-900 px-4 py-2 rounded font-bold transition"
                : "bg-gray-700 text-white px-4 py-2 rounded hover:bg-yellow-400 hover:text-gray-900 transition"
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              isActive 
                ? "bg-yellow-400 text-gray-900 px-4 py-2 rounded font-bold transition"
                : "bg-gray-700 text-white px-4 py-2 rounded hover:bg-yellow-400 hover:text-gray-900 transition"
            }
          >
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}