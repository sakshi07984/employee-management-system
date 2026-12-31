import {
    ArrowRight,
    Building2,
    Plus,
    RefreshCw,
    UserCheck,
    Users,
    Wallet,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import EmployeeTable from "../components/EmployeeTable.jsx";
import StateCard from "../components/stateCard.jsx";
import {
    deleteEmployee,
    getEmployees,
} from "../services/employeeService.js";

const Dashboard = () => {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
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
        err.response?.data?.message ||
        "Unable to load employees. Check your backend server."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const departments = useMemo(
    () => new Set(employees.map((emp) => emp.department).filter(Boolean)).size,
    [employees]
  );

  const totalSalary = useMemo(
    () => employees.reduce((sum, emp) => sum + Number(emp.salary || 0), 0),
    [employees]
  );

  const recentEmployees = [...employees].slice(-5).reverse();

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
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p className="page-subtitle">
            Welcome back! Here's what's happening with your team.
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

      {error && (
        <div className="error-banner">
          <span>{error}</span>
          <button onClick={fetchEmployees}>
            <RefreshCw size={16} /> Retry
          </button>
        </div>
      )}

      <div className="stats-grid">
        <StateCard
          title="Total Employees"
          value={loading ? "..." : employees.length}
          icon={Users}
          color="indigo"
          change="Live"
        />

        <StateCard
          title="Departments"
          value={loading ? "..." : departments}
          icon={Building2}
          color="blue"
          change="Live"
        />

        <StateCard
          title="Total Salary"
          value={
            loading
              ? "..."
              : `₹${totalSalary.toLocaleString("en-IN")}`
          }
          icon={Wallet}
          color="purple"
          change="Live"
        />

        <StateCard
          title="Employee Records"
          value={loading ? "..." : employees.length}
          icon={UserCheck}
          color="green"
          change="Live"
        />
      </div>

      <div className="dashboard-grid">
        <section className="content-card recent-card">
          <div className="section-header">
            <div>
              <h2>Recent Employees</h2>
              <p>Latest employee records in your organization</p>
            </div>

            <button
              className="text-btn"
              onClick={() => navigate("/employees")}
            >
              View All <ArrowRight size={16} />
            </button>
          </div>

          {loading ? (
            <div className="loading-state">Loading employees...</div>
          ) : (
            <EmployeeTable
              employees={recentEmployees}
              onEdit={(employee) =>
                navigate("/add-employee", { state: { employee } })
              }
              onDelete={handleDelete}
            />
          )}
        </section>

        <section className="content-card department-card">
          <div className="section-header">
            <div>
              <h2>Department Overview</h2>
              <p>Employees by department</p>
            </div>
          </div>

          {loading ? (
            <div className="loading-state">Loading...</div>
          ) : departments === 0 ? (
            <div className="empty-state compact">
              <h3>No department data</h3>
              <p>Add employees to see the overview.</p>
            </div>
          ) : (
            <>
              <div className="department-list">
                {[...new Set(employees.map((e) => e.department).filter(Boolean))]
                  .map((department, index) => {
                    const count = employees.filter(
                      (e) => e.department === department
                    ).length;
                    const percentage = Math.round(
                      (count / employees.length) * 100
                    );

                    return (
                      <div className="department-item" key={department}>
                        <div className="department-item-top">
                          <span>
                            <i className={`department-dot dot-${index % 4}`} />
                            {department}
                          </span>
                          <strong>{count}</strong>
                        </div>
                        <div className="progress-track">
                          <div
                            className={`progress-fill fill-${index % 4}`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <small>{percentage}% of employees</small>
                      </div>
                    );
                  })}
              </div>

              <div className="department-total">
                <span>Total employees</span>
                <strong>{employees.length}</strong>
              </div>
            </>
          )}
        </section>
      </div>

      <section className="welcome-banner">
        <div>
          <span className="banner-label">WORKSPACE MANAGEMENT</span>
          <h2>Build a stronger team, one employee at a time.</h2>
          <p>Keep your employee information organized in one place.</p>
          <button
            className="banner-btn"
            onClick={() => navigate("/add-employee")}
          >
            Add New Employee <ArrowRight size={16} />
          </button>
        </div>
        <div className="banner-decoration">
          <Users size={90} />
        </div>
      </section>
    </div>
  );
};

export default Dashboard;


