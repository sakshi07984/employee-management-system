import {
    BriefcaseBusiness,
    Building2,
    LayoutDashboard,
    LogOut,
    UserPlus,
    Users
} from "lucide-react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const links = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Employees", path: "/employees", icon: Users },
    { name: "Add Employee", path: "/add-employee", icon: UserPlus },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <BriefcaseBusiness size={23} />
        </div>
        <div>
          <h2>WorkSpace</h2>
          <span>Management System</span>
        </div>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-heading">MENU</p>

        <nav className="sidebar-nav">
          {links.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="sidebar-promo">
        <div className="promo-icon">
          <Building2 size={23} />
        </div>
        <h3>Build Better Workforce</h3>
        <p>Manage your team and grow your business.</p>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-admin">
          <div className="admin-avatar">SG</div>
          <div>
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
        </div>

        <button
          className="sidebar-logout"
          type="button"
          onClick={() => window.alert("Logout is not configured yet.")}
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

       