import {
    Filter,
    Plus,
    RefreshCw,
    Search,
    Users,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import EmployeeTable from "../components/EmployeeTable.jsx";
import {
    deleteEmployee,
    getEmployees,
} from "../services/employeeService.js";

const Employees = () => {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getEmployees();
      setEmployees(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to fetch employees."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const departmentOptions = useMemo(
    () => [
      "All",
      ...new Set(employees.map((e) => e.department).filter(Boolean)),
    ],
    [employees]
  );

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const keyword = search.toLowerCase();

      const matchesSearch = [
        employee.name,
        employee.email,
        employee.phone,
        employee.position,
      ].some((value) =>
        String(value || "").toLowerCase().includes(keyword)
      );

      const matchesDepartment =
        department === "All" || employee.department === department;

      return matchesSearch && matchesDepartment;
    });
  }, [employees, search, department]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    try {
      await deleteEmployee(id);
      setEmployees((previous) =>
        previous.filter((employee) => employee._id !== id)
      );
    } catch (err) {
      window.alert(
        err.response?.data?.message || "Unable to delete employee."
      );
    }
  };

  return (
    <div className="employees-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">TEAM DIRECTORY</p>
          <h1>Employees</h1>
          <p className="page-subtitle">
            Manage and organize all your employee records.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={() => navigate("/add-employee")}
        >
          <Plus size={18} />
          Add Employee
        </button>
      </div>

      <div className="employee-summary">
        <div className="summary-icon">
          <Users size={24} />
        </div>
        <div>
          <span>Total Employees</span>
          <strong>{loading ? "..." : employees.length}</strong>
        </div>
      </div>

      {error && (
        <div className="error-banner">
          <span>{error}</span>
          <button onClick={fetchEmployees}>
            <RefreshCw size={16} /> Retry
          </button>
        </div>
      )}

      <section className="content-card employees-list-card">
        <div className="section-header">
          <div>
            <h2>All Employees</h2>
            <p>
              Showing {filteredEmployees.length} of {employees.length} records
            </p>
          </div>

          <button
            className="secondary-btn"
            onClick={fetchEmployees}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        <div className="filter-row">
          <div className="employee-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search by name, email or position..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="department-filter">
            <Filter size={17} />
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              {departmentOptions.map((item) => (
                <option key={item} value={item}>
                  {item === "All" ? "All Departments" : item}
                </option>
              ))}
            </select>
          </div>

          <button
            className="reset-btn"
            onClick={() => {
              setSearch("");
              setDepartment("All");
            }}
          >
            Reset
          </button>
        </div>

        {loading ? (
          <div className="loading-state">Loading employees...</div>
        ) : (
          <EmployeeTable
            employees={filteredEmployees}
            onEdit={(employee) =>
              navigate("/add-employee", { state: { employee } })
            }
            onDelete={handleDelete}
          />
        )}
      </section>
    </div>
  );
};

export default Employees;

