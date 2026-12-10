import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import API from "../component/api";

function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [filter, setFilter] = useState("All");
    const [projectData, setProjectData] = useState({
        id: "",
        name: "",
        description: "",
        startDate: "",
        deadline: "",
        status: "Pending",
        progress: 0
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

    const getProjects = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await API.get("/api/projects", config);
            setProjects(response.data.projects || []);
        } catch (error) {
            setError(error.response?.data?.message || "Unable to fetch projects");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getProjects();
    }, []);

    const handleChange = (e) => {
        setProjectData({
            ...projectData,
            [e.target.name]: e.target.value
        });
    };

    const openCreateForm = () => {
        setProjectData({
            id: "",
            name: "",
            description: "",
            startDate: "",
            deadline: "",
            status: "Pending",
            progress: 0
        });
        setEditMode(false);
        setShowForm(true);
        setError("");
    };

    const openEditForm = (project) => {
        setProjectData({
            id: project._id,
            name: project.name,
            description: project.description || "",
            startDate: project.startDate ? project.startDate.substring(0, 10) : "",
            deadline: project.deadline ? project.deadline.substring(0, 10) : "",
            status: project.status,
            progress: project.progress
        });
        setEditMode(true);
        setShowForm(true);
        setError("");
    };

    const submitProject = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const data = {
                name: projectData.name,
                description: projectData.description,
                startDate: projectData.startDate,
                deadline: projectData.deadline || null,
                status: projectData.status,
                progress: Number(projectData.progress)
            };

            if (editMode) {
                await API.put(`/api/projects/${projectData.id}`, data, config);
            } else {
                await API.post("/api/projects", data, config);
            }

            setShowForm(false);
            getProjects();
        } catch (error) {
            setError(error.response?.data?.message || "Unable to save project");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this project?")) {
            return;
        }

        try {
            await API.delete(`/api/projects/${id}`, config);
            getProjects();
        } catch (error) {
            setError(error.response?.data?.message || "Unable to delete project");
        }
    };

    const filteredProjects = filter === "All"
        ? projects
        : projects.filter((project) => project.status === filter);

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
                    <h1 className="text-3xl font-bold text-gray-800">Projects</h1>
                    {isAdmin && (
                        <button onClick={openCreateForm} className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700">
                            + Add Project
                        </button>
                    )}
                </div>

                {error && (
                    <p className="mb-4 rounded bg-red-100 p-3 text-red-700">{error}</p>
                )}

                {showForm && (
                    <form onSubmit={submitProject} className="mb-6 grid gap-3 rounded-lg bg-white p-6 shadow sm:grid-cols-2">
                        <h2 className="text-xl font-semibold sm:col-span-2">
                            {editMode ? "Edit Project" : "Add Project"}
                        </h2>

                        <input name="name" placeholder="Project Name" value={projectData.name} onChange={handleChange} required className="rounded border p-3" />
                        <select name="status" value={projectData.status} onChange={handleChange} className="rounded border p-3">
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Completed</option>
                        </select>
                        <textarea name="description" placeholder="Description" value={projectData.description} onChange={handleChange} className="rounded border p-3 sm:col-span-2" />
                        <div>
                            <label className="mb-1 block text-sm">Start Date</label>
                            <input type="date" name="startDate" value={projectData.startDate} onChange={handleChange} required className="w-full rounded border p-3" />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm">Deadline</label>
                            <input type="date" name="deadline" value={projectData.deadline} onChange={handleChange} className="w-full rounded border p-3" />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="mb-1 block text-sm">Progress: {projectData.progress}%</label>
                            <input type="range" name="progress" min="0" max="100" value={projectData.progress} onChange={handleChange} className="w-full" />
                        </div>
                        <div className="sm:col-span-2">
                            <button type="submit" className="rounded bg-green-600 px-5 py-2 text-white">
                                {editMode ? "Update Project" : "Save Project"}
                            </button>
                            <button type="button" onClick={() => setShowForm(false)} className="ml-3 rounded bg-gray-500 px-5 py-2 text-white">
                                Cancel
                            </button>
                        </div>
                    </form>
                )}

                <div className="mb-5">
                    <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded border bg-white p-2">
                        <option>All</option>
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                    </select>
                </div>

                {loading ? (
                    <p className="rounded bg-white p-6 text-center shadow">Loading projects...</p>
                ) : filteredProjects.length === 0 ? (
                    <p className="rounded bg-white p-6 text-center text-gray-500 shadow">No projects found.</p>
                ) : (
                    <div className="grid gap-5 md:grid-cols-2">
                        {filteredProjects.map((project) => (
                            <div key={project._id} className="rounded-lg bg-white p-5 shadow">
                                <div className="mb-3 flex items-start justify-between gap-3">
                                    <h2 className="text-xl font-semibold text-gray-800">{project.name}</h2>
                                    <span className={`rounded px-2 py-1 text-sm ${project.status === "Completed" ? "bg-green-100 text-green-700" : project.status === "In Progress" ? "bg-blue-100 text-blue-700" : "bg-yellow-100 text-yellow-700"}`}>
                                        {project.status}
                                    </span>
                                </div>
                                <p className="mb-4 text-gray-600">{project.description || "No description"}</p>
                                <p className="text-sm text-gray-600">Start: {formatDate(project.startDate)}</p>
                                <p className="mb-3 text-sm text-gray-600">Deadline: {formatDate(project.deadline)}</p>
                                <p className="mb-1 text-sm font-medium">Progress: {project.progress}%</p>
                                <div className="h-3 overflow-hidden rounded bg-gray-200">
                                    <div className="h-full bg-blue-600" style={{ width: `${project.progress}%` }}></div>
                                </div>
                                {isAdmin && (
                                    <div className="mt-4 space-x-2">
                                        <button onClick={() => openEditForm(project)} className="rounded bg-blue-600 px-3 py-1 text-white">Edit</button>
                                        <button onClick={() => handleDelete(project._id)} className="rounded bg-red-600 px-3 py-1 text-white">Delete</button>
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

export default Projects;
