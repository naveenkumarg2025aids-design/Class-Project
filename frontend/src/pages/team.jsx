import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import API from "../component/api";

function Team() {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [memberData, setMemberData] = useState({
        id: "",
        name: "",
        email: "",
        role: "",
        department: "",
        joinedDate: ""
    });

    const token = localStorage.getItem("token");
    let isAdmin = false;

    try {
        if (token) {
            isAdmin = jwtDecode(token).role === "admin";
        }
    } catch (error) {
        isAdmin = false;
    }

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    const getMembers = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await API.get("/api/team", config);
            setMembers(response.data.members || []);
        } catch (error) {
            setError(error.response?.data?.message || "Unable to fetch team members");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getMembers();
    }, []);

    const handleChange = (e) => {
        setMemberData({
            ...memberData,
            [e.target.name]: e.target.value
        });
    };

    const openCreateForm = () => {
        setMemberData({
            id: "",
            name: "",
            email: "",
            role: "",
            department: "",
            joinedDate: ""
        });
        setEditMode(false);
        setShowForm(true);
        setError("");
    };

    const openEditForm = (member) => {
        setMemberData({
            id: member._id,
            name: member.name,
            email: member.email,
            role: member.role,
            department: member.department || "",
            joinedDate: member.joinedDate ? member.joinedDate.substring(0, 10) : ""
        });
        setEditMode(true);
        setShowForm(true);
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const data = {
                name: memberData.name,
                email: memberData.email,
                role: memberData.role,
                department: memberData.department,
                joinedDate: memberData.joinedDate || null
            };

            if (editMode) {
                await API.put(`/api/team/${memberData.id}`, data, config);
            } else {
                await API.post("/api/team", data, config);
            }

            setShowForm(false);
            getMembers();
        } catch (error) {
            setError(error.response?.data?.message || "Unable to save team member");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this team member?")) {
            return;
        }

        try {
            await API.delete(`/api/team/${id}`, config);
            getMembers();
        } catch (error) {
            setError(error.response?.data?.message || "Unable to delete team member");
        }
    };

    const filteredMembers = members.filter((member) => {
        const text = `${member.name} ${member.email}`.toLowerCase();
        return text.includes(search.toLowerCase());
    });

    const formatDate = (date) => {
        if (!date) return "-";
        return new Date(date).toLocaleDateString();
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="flex flex-wrap gap-2 border-b bg-white px-4 py-3 sm:px-8">
                <NavLink to="/dashboard" className={({ isActive }) => `rounded px-3 py-2 ${isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"}`}>Dashboard</NavLink>
                <NavLink to="/project" className={({ isActive }) => `rounded px-3 py-2 ${isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"}`}>Projects</NavLink>
                <NavLink to="/team" className={({ isActive }) => `rounded px-3 py-2 ${isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"}`}>Team</NavLink>
                <NavLink to="/task" className={({ isActive }) => `rounded px-3 py-2 ${isActive ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-100"}`}>Tasks</NavLink>
            </nav>

            <div className="mx-auto max-w-6xl p-4 sm:p-8">
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h1 className="text-3xl font-bold text-gray-800">Team</h1>
                    {isAdmin && (
                        <button onClick={openCreateForm} className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700">
                            + Add Member
                        </button>
                    )}
                </div>

                {error && (
                    <p className="mb-4 rounded bg-red-100 p-3 text-red-700">{error}</p>
                )}

                {showForm && (
                    <form onSubmit={handleSubmit} className="mb-6 grid gap-3 rounded-lg bg-white p-6 shadow sm:grid-cols-2">
                        <h2 className="text-xl font-semibold sm:col-span-2">
                            {editMode ? "Edit Team Member" : "Add Team Member"}
                        </h2>
                        <input name="name" placeholder="Name" value={memberData.name} onChange={handleChange} required className="rounded border p-3" />
                        <input type="email" name="email" placeholder="Email" value={memberData.email} onChange={handleChange} required className="rounded border p-3" />
                        <input name="role" placeholder="Role" value={memberData.role} onChange={handleChange} required className="rounded border p-3" />
                        <input name="department" placeholder="Department" value={memberData.department} onChange={handleChange} className="rounded border p-3" />
                        <div className="sm:col-span-2">
                            <label className="mb-1 block text-sm">Joined Date</label>
                            <input type="date" name="joinedDate" value={memberData.joinedDate} onChange={handleChange} className="w-full rounded border p-3" />
                        </div>
                        <div className="sm:col-span-2">
                            <button type="submit" className="rounded bg-green-600 px-5 py-2 text-white">
                                {editMode ? "Update Member" : "Save Member"}
                            </button>
                            <button type="button" onClick={() => setShowForm(false)} className="ml-3 rounded bg-gray-500 px-5 py-2 text-white">
                                Cancel
                            </button>
                        </div>
                    </form>
                )}

                <input type="text" placeholder="Search by name or email" value={search} onChange={(e) => setSearch(e.target.value)} className="mb-5 w-full max-w-md rounded border bg-white p-3" />

                {loading ? (
                    <p className="rounded bg-white p-6 text-center shadow">Loading team members...</p>
                ) : filteredMembers.length === 0 ? (
                    <p className="rounded bg-white p-6 text-center text-gray-500 shadow">No team members found.</p>
                ) : (
                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                        {filteredMembers.map((member) => (
                            <div key={member._id} className="rounded-lg bg-white p-5 shadow">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                                        {member.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <h2 className="font-semibold text-gray-800">{member.name}</h2>
                                        <p className="text-sm text-gray-500">{member.email}</p>
                                    </div>
                                </div>
                                <p className="text-sm"><strong>Role:</strong> {member.role}</p>
                                <p className="text-sm"><strong>Department:</strong> {member.department || "-"}</p>
                                <p className="mb-4 text-sm"><strong>Joined:</strong> {formatDate(member.joinedDate)}</p>
                                {isAdmin && (
                                    <div className="space-x-2">
                                        <button onClick={() => openEditForm(member)} className="rounded bg-blue-600 px-3 py-1 text-white">Edit</button>
                                        <button onClick={() => handleDelete(member._id)} className="rounded bg-red-600 px-3 py-1 text-white">Delete</button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Team;
