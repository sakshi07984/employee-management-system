import { Mail, Pencil, Phone, Trash2 } from "lucide-react";

const EmployeeTable = ({
  employees = [],
  onEdit,
  onDelete,
}) => {
  const getInitials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();

  const colors = ["purple", "blue", "pink", "orange", "green"];

  if (!employees.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon">👥</div>
        <h3>No employees found</h3>
        <p>Add an employee or change your search.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="employee-table">
        <thead>
          <tr>
            <th>EMPLOYEE</th>
            <th>PHONE</th>
            <th>DEPARTMENT</th>
            <th>POSITION</th>
            <th>SALARY</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee, index) => (
            <tr key={employee._id}>
              <td>
                <div className="employee-info">
                  <div className={`employee-avatar ${colors[index % colors.length]}`}>
                    {getInitials(employee.name)}
                  </div>
                  <div>
                    <strong>{employee.name}</strong>
                    <small>
                      <Mail size={12} />
                      {employee.email}
                    </small>
                  </div>
                </div>
              </td>

              <td>
                <span className="phone-cell">
                  <Phone size={14} />
                  {employee.phone}
                </span>
              </td>

              <td>
                <span className="department-badge">
                  {employee.department}
                </span>
              </td>

              <td>{employee.position}</td>

              <td className="salary-cell">
                ₹{Number(employee.salary || 0).toLocaleString("en-IN")}
              </td>

              <td>
                <div className="table-actions">
                  <button
                    type="button"
                    className="edit-btn"
                    title="Edit employee"
                    onClick={() => onEdit?.(employee)}
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    className="delete-btn"
                    title="Delete employee"
                    onClick={() => onDelete?.(employee._id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;

