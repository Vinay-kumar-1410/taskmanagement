import { io } from "socket.io-client";
import { useEffect, useState } from "react";
import api from "../services/api";

const socket = io("http://localhost:5000");

function Dashboard() {

    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState("");
    

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("Work");
    const [status, setStatus] = useState("Pending");
    const [dueDate, setDueDate] = useState("");

    // ==========================
    // Load Tasks
    // ==========================

    const loadTasks = async () => {

        try {

            const res = await api.get("/tasks");

            setTasks(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    useEffect(() => {

        loadTasks();

        socket.on("taskUpdated", () => {

            loadTasks();

        });

        return () => {

            socket.off("taskUpdated");

        };

    }, []);

    // ==========================
    // Add Task
    // ==========================

    const addTask = async () => {

        if (!title) {

            alert("Please enter task title");
            return;

        }

        try {

            await api.post("/tasks", {

                title,
                description,
                category,
                status,
                dueDate

            });

            setTitle("");
            setDescription("");
            setCategory("Work");
            setStatus("Pending");
            setDueDate("");

            loadTasks();

        } catch (err) {

            console.log(err);

        }

    };

    // ==========================
    // Delete Task
    // ==========================

    const deleteTask = async (id) => {

        if (!window.confirm("Delete this task?")) return;

        try {

            await api.delete(`/tasks/${id}`);

            loadTasks();

        } catch (err) {

            console.log(err);

        }

    };

    // ==========================
    // Edit Task
    // ==========================

    const editTask = async (task) => {

        const newTitle = prompt("Task Title", task.title);

        if (newTitle === null) return;

        const newDescription = prompt("Description", task.description);

        if (newDescription === null) return;

        const newCategory = prompt(

            "Category (Work/Personal/Study/Shopping/Health)",

            task.category

        );

        if (newCategory === null) return;

        const newStatus = prompt(

            "Status (Pending/In Progress/Completed)",

            task.status

        );

        if (newStatus === null) return;

        const newDueDate = prompt(

            "Due Date (YYYY-MM-DD)",

            task.dueDate || ""

        );

        if (newDueDate === null) return;

        try {

            await api.put(`/tasks/${task.id}`, {

                title: newTitle,
                description: newDescription,
                category: newCategory,
                status: newStatus,
                dueDate: newDueDate

            });

            loadTasks();

        } catch (err) {

            console.log(err);

        }

    };

    // ==========================
    // Logout
    // ==========================

    const logout = () => {

        localStorage.removeItem("token");

        window.location.href = "/";

    };
        return (

        <div className="container mt-5">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>Task Dashboard</h2>
                <div className="mb-4">

    <input
        type="text"
        className="form-control"
        placeholder="🔍 Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
    />

</div>
<div>

    <button
        className="btn btn-primary me-2"
        onClick={() => window.location.href = "/profile"}
    >
        Profile
    </button>

    <button
        className="btn btn-danger"
        onClick={logout}
    >
        Logout
    </button>

</div>

            </div>

            <div className="card shadow p-4 mb-4">

                <h4 className="mb-3">Add New Task</h4>

                <input
                    className="form-control mb-3"
                    placeholder="Task Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <textarea
                    className="form-control mb-3"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <select
                    className="form-select mb-3"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option>Work</option>
                    <option>Personal</option>
                    <option>Study</option>
                    <option>Shopping</option>
                    <option>Health</option>
                </select>

                <select
                    className="form-select mb-3"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                </select>

                <input
                    type="date"
                    className="form-control mb-3"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />

                <button
                    className="btn btn-success"
                    onClick={addTask}
                >
                    Add Task
                </button>

            </div>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>Title</th>
                        <th>Description</th>
                        <th>Category</th>
                        <th>Status</th>
                        <th>Due Date</th>
                        <th width="180">Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        tasks.length === 0 ?

                            (
                                <tr>

                                    <td
                                        colSpan="6"
                                        className="text-center"
                                    >
                                        No Tasks Found
                                    </td>

                                </tr>
                            )

                            :

                           tasks
    .filter(task =>
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase())
    )
    .map(task => (

                                <tr key={task.id}>

                                    <td>{task.title}</td>

                                    <td>{task.description}</td>

                                    <td>

                                        <span className="badge bg-primary">

                                            {task.category}

                                        </span>

                                    </td>

                                    <td>

                                        {
                                            task.status === "Completed"

                                                ?

                                                <span className="badge bg-success">

                                                    Completed

                                                </span>

                                                :

                                                task.status === "In Progress"

                                                    ?

                                                    <span className="badge bg-warning text-dark">

                                                        In Progress

                                                    </span>

                                                    :

                                                    <span className="badge bg-secondary">

                                                        Pending

                                                    </span>
                                        }

                                    </td>

                                    <td>

                                        {
                                            task.dueDate

                                                ?

                                                new Date(task.dueDate).toLocaleDateString()

                                                :

                                                "-"
                                        }

                                    </td>

                                    <td>

                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() => editTask(task)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => deleteTask(task.id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))
                    }

                </tbody>

            </table>

        </div>

    );

}

export default Dashboard;