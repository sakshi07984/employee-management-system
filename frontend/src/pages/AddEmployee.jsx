import {
    ArrowLeft,
    BriefcaseBusiness,
    Building2,
    Mail,
    Phone,
    Save,
    User,
    Wallet,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
    addEmployee,
    updateEmployee,
} from "../services/employeeService.js";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  department: "",
  position: "",
  salary: "",
};

const AddEmployees = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const employee = location.state?.employee;
  const isEditing = Boolean(employee?._id);

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (employee) {
      setForm({
        name: employee.name || "",
        email: employee.email || "",
        phone: employee.phone || "",
        department: employee.department || "",
        position: employee.position || "",
        salary: employee.salary ?? "",
      });
    } else {
      setForm(initialForm);
    }
  }, [employee]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (Number(form.salary) < 0) {
      setError("Salary cannot be negative.");
      return;
    }

    try {
      setLoading(true);

      const employeeData = {
        ...form,
        salary: Number(form.salary),
      };

      if (isEditing) {
        await updateEmployee(employee._id, employeeData);
      } else {
        await addEmployee(employeeData);
      }

      navigate("/employees");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-employee-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">EMPLOYEE MANAGEMENT</p>
          <h1>{isEditing ? "Edit Employee" : "Add Employee"}</h1>
          <p className="page-subtitle">
            {isEditing
              ? "Update the employee information below."
              : "Enter the details to create a new employee record."}
          </p>
        </div>

        <button
          className="secondary-btn"
          onClick={() => navigate("/employees")}
        >
          <ArrowLeft size={17} />
          Back to Employees
        </button>
      </div>

      <div className="form-layout">
        <section className="content-card employee-form-card">
          <div className="form-card-heading">
            <div className="form-heading-icon">
              <User size={23} />
            </div>
            <div>
              <h2>Personal Information</h2>
              <p>Fill in the employee details carefully.</p>
            </div>
          </div>

          {error && <div className="form-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <div className="form-input-wrap">
                  <User size={18} />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <div className="form-input-wrap">
                  <Mail size={18} />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="example@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <div className="form-input-wrap">
                  <Phone size={18} />
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter phone number"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="department">Department *</label>
                <div className="form-input-wrap">
                  <Building2 size={18} />
                  <select
                    id="department"
                    name="department"
                    value={form.department}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select department</option>
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="Operations">Operations</option>
                    <option value="Design">Design</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="position">Job Position *</label>
                <div className="form-input-wrap">
                  <BriefcaseBusiness size={18} />
                  <input
                    id="position"
                    name="position"
                    type="text"
                    placeholder="Enter job position"
                    value={form.position}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="salary">Monthly Salary (₹) *</label>
                <div className="form-input-wrap">
                  <Wallet size={18} />
                  <input
                    id="salary"
                    name="salary"
                    type="number"
                    min="0"
                    placeholder="Enter salary"
                    value={form.salary}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => navigate("/employees")}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-btn"
                disabled={loading}
              >
                <Save size={17} />
                {loading
                  ? "Saving..."
                  : isEditing
                  ? "Update Employee"
                  : "Save Employee"}
              </button>
            </div>
          </form>
        </section>

        <aside className="form-help-card">
          <div className="help-icon">
            <BriefcaseBusiness size={26} />
          </div>
          <h3>Employee Information</h3>
          <p>
            Keep employee details accurate and up to date. These records
            will be available in your employee directory.
          </p>
          <div className="help-divider" />
          <div className="help-point">
            <span>01</span>
            <p>Enter valid contact information.</p>
          </div>
          <div className="help-point">
            <span>02</span>
            <p>Select the correct department.</p>
          </div>
          <div className="help-point">
            <span>03</span>
            <p>Verify salary before saving.</p>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default AddEmployees;

