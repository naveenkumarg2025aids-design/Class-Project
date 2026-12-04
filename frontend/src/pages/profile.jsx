
import { useEffect, useState } from "react";
import API from "../component/api";

function Dashboard() {
    const [userdata, setUserdata] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");

                if (!token) {
                    setError("Please login first");
                    return;
                }

                const response = await API.get(
                    "/api/users/getUserById",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setUserdata(response.data.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to fetch user details"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h2 className="text-xl font-semibold">
                    Loading Profile...
                </h2>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h2 className="text-xl font-semibold text-red-600">
                    {error}
                </h2>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-green-100 p-8">
            <h1 className="text-3xl font-bold mb-6">
                Dashboard
            </h1>

            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold mb-4">
                    User Profile
                </h2>

                <p className="mb-3">
                    <b>Name:</b> {userdata?.name || "N/A"}
                </p>

                <p className="mb-3">
                    <b>Email:</b> {userdata?.email || "N/A"}
                </p>

                <p className="mb-3">
                    <b>Age:</b> {userdata?.age || "N/A"}
                </p>

                <p>
                    <b>Role:</b> {userdata?.role || "N/A"}
                </p>
            </div>
        </div>
    );
}

export default Dashboard;
