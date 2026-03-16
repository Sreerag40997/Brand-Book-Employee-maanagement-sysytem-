import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { createEmployee, updateEmployee, getEmployeeById } from "../service/endpoints";
import { useNavigate, useParams, Link } from "react-router-dom";

function EmployeeForm() {

  const navigate = useNavigate();
  const { id } = useParams();

  const [employee, setEmployee] = useState({
    name: "",
    role: "",
    email: "",
    department: ""
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (id) loadEmployee();
  }, []);

  const loadEmployee = async () => {
    try {
      const res = await getEmployeeById(id);
      setEmployee(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });

    // Remove error when user types
    setErrors({
      ...errors,
      [e.target.name]: ""
    });
  };

  const validateForm = () => {

    let newErrors = {};

    if (!employee.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!employee.role.trim()) {
      newErrors.role = "Role is required";
    }

    if (!employee.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(employee.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!employee.department.trim()) {
      newErrors.department = "Department is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the form errors ❌");
      return;
    }

    try {

      if (id) {
        await updateEmployee(id, employee);
        toast.success("Employee updated successfully ✅");
      } else {
        await createEmployee(employee);
        toast.success("Employee added successfully 🎉");
      }

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (error) {
      toast.error("Something went wrong ❌");
      console.error(error);
    }
  };

  return (
    <div style={styles.container}>

      <ToastContainer position="top-right" autoClose={3000} />

      <div style={styles.card}>

        <h2 style={styles.title}>
          {id ? "Edit Employee" : "Add Employee"}
        </h2>

        <form onSubmit={handleSubmit} style={styles.form}>

          {/* Name */}
          <input
            style={styles.input}
            name="name"
            placeholder="Name"
            value={employee.name}
            onChange={handleChange}
          />
          {errors.name && <span style={styles.error}>{errors.name}</span>}

          {/* Role */}
          <input
            style={styles.input}
            name="role"
            placeholder="Role"
            value={employee.role}
            onChange={handleChange}
          />
          {errors.role && <span style={styles.error}>{errors.role}</span>}

          {/* Email */}
          <input
            style={styles.input}
            name="email"
            placeholder="Email"
            value={employee.email}
            onChange={handleChange}
          />
          {errors.email && <span style={styles.error}>{errors.email}</span>}

          {/* Department */}
          <input
            style={styles.input}
            name="department"
            placeholder="Department"
            value={employee.department}
            onChange={handleChange}
          />
          {errors.department && <span style={styles.error}>{errors.department}</span>}

          <button type="submit" style={styles.submitBtn}>
            {id ? "Update Employee" : "Add Employee"}
          </button>

          <Link to="/">
            <button type="button" style={styles.cancelBtn}>
              Cancel
            </button>
          </Link>

        </form>

      </div>

    </div>
  );
}

const styles = {

  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#f4f6f8"
  },

  card: {
    background: "white",
    padding: "30px",
    borderRadius: "8px",
    width: "400px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  },

  title: {
    textAlign: "center",
    marginBottom: "20px"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "8px"
  },

  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },

  submitBtn: {
    padding: "10px",
    background: "#2ecc71",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "15px",
    marginTop: "10px"
  },

  cancelBtn: {
    padding: "10px",
    background: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "15px",
    marginTop: "5px"
  },

  error: {
    color: "red",
    fontSize: "13px",
    marginBottom: "5px"
  }

};

export default EmployeeForm;
