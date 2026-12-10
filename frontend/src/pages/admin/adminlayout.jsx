import { NavLink, Outlet } from "react-router-dom";

function Admin() {
    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-gray-500 via-white to-gray-500">

            <nav className="flex gap-6 p-4">
                <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? "font-bold text-blue-700" : "text-gray-700"}>Dashboard</NavLink>
                <NavLink to="/project" className={({ isActive }) => isActive ? "font-bold text-blue-700" : "text-gray-700"}>Projects</NavLink>
                <NavLink to="/team" className={({ isActive }) => isActive ? "font-bold text-blue-700" : "text-gray-700"}>Team</NavLink>
                <NavLink to="/task" className={({ isActive }) => isActive ? "font-bold text-blue-700" : "text-gray-700"}>Tasks</NavLink>
                <NavLink to="/admin/settings" className={({ isActive }) => isActive ? "font-bold text-blue-700" : "text-gray-700"}>Settings</NavLink>
                <NavLink to="/admin/userdetails" className={({ isActive }) => isActive ? "font-bold text-blue-700" : "text-gray-700"}>UserDetails</NavLink>
            </nav>

            <Outlet />

        </div>
    );
}

export default Admin;