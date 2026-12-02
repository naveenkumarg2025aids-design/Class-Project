
import { useEffect, useState } from "react";
import API from "../../component/api";

function AdminDashboard() {

    const [userdata, setUserdata] = useState([]);

    useEffect(() => {

        const getdata = async () => {
            try {

                const token = localStorage.getItem("token")v
                const response = await API.get("/api/users/getusers",{
                    headers:{
                        //"bearer" + token this change to this instead `Bearer ${token}`
                        Authorization:`Bearer ${token}`
                    }
                });

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                }
                else {
                    console.log(response.data.message);
                }
            }
            catch (error) {
                console.error(error.response?.data || error.message);
            }
        };

        getdata();

    }, []);

    return (
    <div className="min-h-screen w-full p-6 bg-yellow-100">

        <h1 className="text-2xl font-bold text-center mb-8">
            Admin Dashboard
        </h1>

        <div className="w-full overflow-x-auto">
            <table className="w-full border-collapse bg-white shadow-md rounded-lg">

                <thead className="bg-gray-400 text-white">
                    <tr>
                        <th className="px-4 py-3 text-center">S.no</th>
                        <th className="px-4 py-3 text-center">User ID</th>
                        <th className="px-4 py-3 text-center">Name</th>
                        <th className="px-4 py-3 text-center">Email</th>
                        <th className="px-4 py-3 text-center">Age</th>
                    </tr>
                </thead>

                <tbody>
                    {userdata.map((user, index) => (
                        <tr
                            key={user._id}
                            className="border-b border-gray-200 hover:bg-gray-100"
                        >
                            <td className="px-4 py-3 text-center">{index + 1}</td>
                            <td className="px-4 py-3 text-center">{user._id}</td>
                            <td className="px-4 py-3 text-center">{user.name}</td>
                            <td className="px-4 py-3 text-center">{user.email}</td>
                            <td className="px-4 py-3 text-center">{user.age}</td>
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>

    </div>
);
}

export default AdminDashboard;
