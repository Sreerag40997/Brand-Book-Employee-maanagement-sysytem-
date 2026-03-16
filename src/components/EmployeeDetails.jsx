import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getEmployeeById } from "../service/endpoints";

function EmployeeDetails() {

  const { id } = useParams();
  const [employee, setEmployee] = useState({});

  useEffect(() => {
    fetchEmployee();
  }, []);

  const fetchEmployee = async () => {
    try {
      const res = await getEmployeeById(id);
      setEmployee(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={styles.container}>
      
      <div style={styles.card}>
        <h2 style={styles.title}>Employee Details</h2>

        <div style={styles.row}>
          <span style={styles.label}>Name:</span>
          <span>{employee.name}</span>
        </div>

        <div style={styles.row}>
          <span style={styles.label}>Role:</span>
          <span>{employee.role}</span>
        </div>

        <div style={styles.row}>
          <span style={styles.label}>Email:</span>
          <span>{employee.email}</span>
        </div>

        <div style={styles.row}>
          <span style={styles.label}>Department:</span>
          <span>{employee.department}</span>
        </div>

        <Link to="/">
          <button style={styles.backBtn}>⬅ Back</button>
        </Link>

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
    marginBottom: "20px",
    textAlign: "center"
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
    fontSize: "16px"
  },

  label: {
    fontWeight: "bold"
  },

  backBtn: {
    marginTop: "20px",
    padding: "10px",
    width: "100%",
    background: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }

};

export default EmployeeDetails;
