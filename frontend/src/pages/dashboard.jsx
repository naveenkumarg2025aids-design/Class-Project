
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../component/api";

function Dashboard() {

    const navigate = useNavigate();

    const [userdata, setUserdata] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const getUser = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/users/getUserById", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                setUserdata(response.data.data);

            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to load dashboard"
                );
            }
        };

        getUser();
    }, []);

    
return (
    <div className="min-h-screen bg-gray-100 p-8">

        {userdata && (
            <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow">

                <h1 className="mb-6 text-2xl font-bold">
                    Welcome, {userdata.name}!
                </h1>

                <p className="mb-2">
                    <strong>Name:</strong> {userdata.name}
                </p>

                <p className="mb-6">
                    <strong>Email:</strong> {userdata.email}
                </p>

                <button
                    onClick={() => navigate("/task")}
                    className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                >
                    View Tasks
                </button>
                <button
                    onClick={() => navigate("/project")}
                    className="ml-3 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                >
                    View Projects
                </button>
                <button
                    onClick={() => navigate("/team")}
                    className="ml-3 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                >
                    View Team
                </button>

            </div>
        )}

        {error && <p className="text-red-600">{error}</p>}

    </div>
);
}

export default Dashboard;
