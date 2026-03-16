import React, { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../service/endpoints";
import { Link } from "react-router-dom";


function EmployeeTable() {
    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");
    const [filterDept, setFilterDept] = useState("");

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const res = await getEmployees();
            console.log(res.data);
            setEmployees(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this employee?")) {
            await deleteEmployee(id);
            fetchEmployees();
        }
    };

    const filteredEmployees = employees.filter((emp) => {
        return (
            emp.name?.toLowerCase().includes(search.toLowerCase()) &&
            (filterDept === "" ||
                emp.department?.toLowerCase() === filterDept.toLowerCase())
        );
    });

    return (
        <div style={styles.container}>
                    <h1 style={{ textAlign: "center" }}>Employee Management System</h1>

            <h2 style={styles.title}>Employee Management</h2>

            {/* Top Controls */}
            <div style={styles.controls}>
                <input
                    type="text"
                    placeholder="Search employee..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={styles.search}
                />

                <select
                    value={filterDept}
                    onChange={(e) => setFilterDept(e.target.value)}
                    style={styles.filter}
                >
                    <option value="">All Departments</option>
                    <option value="sales">Sales</option>
                    <option value="hr">HR</option>
                    <option value="it">IT</option>

                </select>

                <Link to="/add-employee">
                    <button style={styles.addBtn}>+ Add Employee</button>
                </Link>
            </div>

            {/* Table */}
            <table style={styles.table}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Role</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredEmployees.map((emp) => (
                        <tr key={emp.id}>
                            <td>{emp.id}</td>

                            <td>
                                <Link to={`/employee/${emp.id}`}>
                                    {emp.name}
                                </Link>
                            </td>

                            <td>{emp.role}</td>
                            <td>{emp.email}</td>
                            <td>{emp.department}</td>

                            <td>
                                <Link to={`/edit-employee/${emp.id}`}>
                                    <button style={styles.editBtn}>Edit</button>
                                </Link>

                                <button
                                    style={styles.deleteBtn}
                                    onClick={() => handleDelete(emp.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>


                    ))}
                </tbody>
            </table>
        </div>
    );
}

const styles = {
    container: {
        padding: "30px",
        fontFamily: "Arial",
    },

    title: {
        marginBottom: "20px",
    },

    controls: {
        display: "flex",
        gap: "10px",
        marginBottom: "20px",
    },

    search: {
        padding: "8px",
        width: "200px",
    },

    filter: {
        padding: "8px",
    },

    addBtn: {
        padding: "8px 14px",
        background: "#2ecc71",
        color: "white",
        border: "none",
        cursor: "pointer",
        borderRadius: "4px",
    },

    table: {
        width: "100%",
        borderCollapse: "collapse",
    },

    editBtn: {
        marginRight: "5px",
        padding: "5px 10px",
        background: "#3498db",
        color: "white",
        border: "none",
        cursor: "pointer",
    },

    deleteBtn: {
        padding: "5px 10px",
        background: "#e74c3c",
        color: "white",
        border: "none",
        cursor: "pointer",
    },
};

export default EmployeeTable;
