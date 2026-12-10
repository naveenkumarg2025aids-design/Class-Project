
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../component/api";

function Tasks() {
    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [taskData, setTaskData] = useState({
        task_id: "",
        title: "",
        description: ""
    });

    const token = localStorage.getItem("token");

    const config = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    // GET TASKS
    const getTasks = async () => {
        try {
            const response = await API.get("/api/tasks", config);
            setTasks(response.data.tasks);
        } catch (error) {
            setError(error.response?.data?.message || "Unable to fetch tasks");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getTasks();
    }, []);

    // HANDLE INPUT
    const handleChange = (e) => {
        setTaskData({
            ...taskData,
            [e.target.name]: e.target.value
        });
    };

    // OPEN CREATE FORM
    const openCreateForm = () => {
        setTaskData({
            task_id: "",
            title: "",
            description: ""
        });
        setEditMode(false);
        setShowForm(true);
    };

    // OPEN EDIT FORM
    const handleEdit = (task) => {
        setTaskData({
            task_id: task.task_id,
            title: task.title,
            description: task.description || ""
        });

        setEditMode(true);
        setShowForm(true);
    };

    // CREATE OR UPDATE TASK
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            if (editMode) {
                await API.put(
                    `/api/tasks/${taskData.task_id}`,
                    {
                        title: taskData.title,
                        description: taskData.description
                    },
                    config
                );
            } else {
                await API.post("/api/tasks", taskData, config);
            }

            setShowForm(false);
            setEditMode(false);

            setTaskData({
                task_id: "",
                title: "",
                description: ""
            });

            getTasks();

        } catch (error) {
            setError(error.response?.data?.message || "Operation failed");
        }
    };

    // DELETE TASK
    const handleDelete = async (task_id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            await API.delete(`/api/tasks/${task_id}`, config);
            getTasks();
        } catch (error) {
            setError(error.response?.data?.message || "Unable to delete task");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <div className="mx-auto max-w-6xl">

                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-gray-800">
                        My Tasks
                    </h1>

                    <button
                        onClick={openCreateForm}
                        className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                    >
                        + Create Task
                    </button>
                </div>

                {error && (
                    <p className="mb-4 rounded bg-red-100 p-3 text-red-700">
                        {error}
                    </p>
                )}

                {/* CREATE / UPDATE FORM */}
                {showForm && (
                    <form
                        onSubmit={handleSubmit}
                        className="mb-6 rounded-lg bg-white p-6 shadow"
                    >
                        <h2 className="mb-4 text-xl font-semibold">
                            {editMode ? "Update Task" : "Create New Task"}
                        </h2>

                        <input
                            type="number"
                            name="task_id"
                            placeholder="Task ID"
                            value={taskData.task_id}
                            onChange={handleChange}
                            min="1"
                            required
                            disabled={editMode}
                            className="mb-3 w-full rounded border p-3 disabled:bg-gray-100"
                        />

                        <input
                            type="text"
                            name="title"
                            placeholder="Task Title"
                            value={taskData.title}
                            onChange={handleChange}
                            required
                            className="mb-3 w-full rounded border p-3"
                        />

                        <textarea
                            name="description"
                            placeholder="Task Description"
                            value={taskData.description}
                            onChange={handleChange}
                            className="mb-3 w-full rounded border p-3"
                        />

                        <button
                            type="submit"
                            className="rounded-lg bg-green-600 px-5 py-2 text-white hover:bg-green-700"
                        >
                            {editMode ? "Update Task" : "Save Task"}
                        </button>

                        <button
                            type="button"
                            onClick={() => setShowForm(false)}
                            className="ml-3 rounded-lg bg-gray-500 px-5 py-2 text-white"
                        >
                            Cancel
                        </button>
                    </form>
                )}

                {/* TASK TABLE */}
                <div className="overflow-x-auto rounded-lg bg-white shadow">
                    <table className="w-full text-left">

                        <thead className="bg-gray-200">
                            <tr>
                                <th className="p-4">Task ID</th>
                                <th className="p-4">Task Title</th>
                                <th className="p-4">Description</th>
                                <th className="p-4">Created At</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="p-6 text-center">
                                        Loading tasks...
                                    </td>
                                </tr>
                            ) : tasks.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="p-6 text-center text-gray-500">
                                        No tasks yet. Create your first task!
                                    </td>
                                </tr>
                            ) : (
                                tasks.map((task) => (
                                    <tr key={task._id} className="border-t">
                                        <td className="p-4">{task.task_id}</td>
                                        <td className="p-4">{task.title}</td>
                                        <td className="p-4">{task.description || "-"}</td>
                                        <td className="p-4">
                                            {new Date(task.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="space-x-2 p-4">
                                            <button
                                                onClick={() => handleEdit(task)}
                                                className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => handleDelete(task.task_id)}
                                                className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>

                    </table>
                </div>

                <button
                    onClick={() => navigate("/project")}
                    className="mt-6 rounded bg-gray-700 px-5 py-2 text-white"
                >
                    Back to Projects
                </button>

            </div>
        </div>
    );
}

export default Tasks;
