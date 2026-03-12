import { NavLink, useNavigate } from "react-router"

export default function Navbar() {
  const navigate = useNavigate()

  function handleLogout() {
    localStorage.clear()
    navigate("/login")
  }

  return (
    <nav className="w-full p-4 bg-purple-400 border-2 border-black rounded-2xl shadow-[2px_2px_0px_rgba(0,0,0,1)]">
      <div className="flex justify-center gap-6">
        <NavLink
          to="/cms"
          className={({ isActive }) =>
            isActive ? "text-2xl font-bold underline" : "text-2xl font-bold"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/cms/add"
          className={({ isActive }) =>
            isActive ? "text-2xl font-bold underline" : "text-2xl font-bold"
          }
        >
          Add Product
        </NavLink>

        <NavLink
          to="/cms/categories"
          className={({ isActive }) =>
            isActive ? "text-2xl font-bold underline" : "text-2xl font-bold"
          }
        >
          Categories
        </NavLink>

        <NavLink
          to="/cms/add-user"
          className={({ isActive }) =>
            isActive ? "text-2xl font-bold underline" : "text-2xl font-bold"
          }
        >
          Add User
        </NavLink>

        <a
          className="text-2xl font-bold text-white cursor-pointer"
          onClick={handleLogout}
        >
          Logout
        </a>
      </div>
    </nav>
  )
}