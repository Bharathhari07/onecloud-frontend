import { useNavigate, useParams } from "react-router-dom";
import { loadEmployees } from "../../utils/employeeStorage";
import EmployeeProfile from "../../components/employee/EmployeeProfile";

export default function EmployeeDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const employees = loadEmployees();
  const employee = employees.find((emp) => emp.id === id);

  if (!employee) {
    return (
      <div style={{ textAlign: "center", padding: "60px 20px", color: "#5b6472" }}>
        <p style={{ marginBottom: 16 }}>No employee found with ID "{id}".</p>
        <button
          type="button"
          onClick={() => navigate("/employees")}
          className="btn-primary"
        >
          Back to Directory
        </button>
      </div>
    );
  }

  return <EmployeeProfile employee={employee} onClose={() => navigate("/employees")} />;
}