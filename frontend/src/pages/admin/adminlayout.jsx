import { Link, Outlet } from "react-router-dom";

function Admin() {
    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-gray-500 via-white to-gray-500">

            <nav className="flex gap-6 p-4">
                <Link to="/admin/dashboard">Dashboard</Link>
                <Link to="/admin/settings">Settings</Link>
                <Link to="/admin/userdetails">UserDetails</Link>
            </nav>

            <Outlet />

        </div>
    );
}

export default Admin;