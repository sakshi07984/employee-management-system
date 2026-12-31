import { Bell, Search } from "lucide-react";

const Navbar = () => {
  return (
    <header className="top-navbar">
      <div className="navbar-left">
        <div>
          <h2>Employee Management</h2>
          <p>Manage your workforce efficiently</p>
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-search">
          <Search size={18} />
          <input type="text" placeholder="Search employees..." />
        </div>

        <button className="notification-btn" type="button" aria-label="Notifications">
          <Bell size={20} />
          <span />
        </button>

        <div className="navbar-profile">
          <div className="admin-avatar">SG</div>
          <div className="profile-info">
            <strong>Admin User</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

