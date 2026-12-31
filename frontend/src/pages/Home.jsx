

import {
    ArrowRight,
    BriefcaseBusiness,
    Building2,
    CalendarDays,
    ChartNoAxesCombined,
    CheckCircle2,
    FileText,
    Menu,
    ShieldCheck,
    UserPlus,
    Users,
    X,
    Zap,
} from "lucide-react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const features = [
    {
      icon: Users,
      title: "Employee Management",
      description:
        "Manage employee records, personal details and departments in one place.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Smart Analytics",
      description:
        "Understand your workforce with clear statistics and visual insights.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Records",
      description:
        "Keep employee information organized and protected.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Easy Management",
      description:
        "Simplify daily HR operations with an organized workspace.",
    },
  ];

  const shortcuts = [
    {
      icon: Users,
      title: "View Employees",
      description: "Explore all employee records",
      path: "/employees",
    },
    {
      icon: UserPlus,
      title: "Add Employee",
      description: "Register a new team member",
      path: "/add-employee",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Dashboard",
      description: "View company overview",
      path: "/dashboard",
    },
  ];

  return (
    <div className="home-page">

      {/* NAVBAR */}
      <header className="home-navbar">

        <div className="home-logo">
          <div className="home-logo-icon">
            <Building2 size={22} />
          </div>

          <div>
            <h2>WorkSpace</h2>
            <span>EMPLOYEE MANAGEMENT</span>
          </div>
        </div>

        <nav className={menuOpen ? "home-nav active" : "home-nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#quick-access" onClick={() => setMenuOpen(false)}>Explore</a>
        </nav>

        <button
          className="home-login-btn"
          onClick={() => navigate("/dashboard")}
        >
          Open Dashboard <ArrowRight size={17} />
        </button>

        <button
          className="home-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </header>

      {/* HERO */}
      <section className="home-hero" id="home">

        <div className="home-hero-content">

          <div className="home-tag">
            <Zap size={15} />
            SMART EMPLOYEE MANAGEMENT
          </div>

          <h1>
            Manage Your Team.
            <span> Grow Your Business.</span>
          </h1>

          <p>
            A smarter way to organize employees, manage information
            and understand your workforce. Everything you need
            to manage your team, all in one place.
          </p>

          <div className="home-hero-actions">

            <button
              className="home-primary-btn"
              onClick={() => navigate("/dashboard")}
            >
              Explore Dashboard <ArrowRight size={18} />
            </button>

            <button
              className="home-secondary-btn"
              onClick={() => navigate("/add-employee")}
            >
              <UserPlus size={18} />
              Add Employee
            </button>

          </div>

          <div className="home-trust">
            <span><CheckCircle2 size={16} /> Easy to use</span>
            <span><CheckCircle2 size={16} /> Organized records</span>
            <span><CheckCircle2 size={16} /> Smart management</span>
          </div>

        </div>

        <div className="home-hero-visual">

          <div className="home-visual-card">

            <div className="home-visual-top">
              <div>
                <span>WORKSPACE</span>
                <h3>Team Overview</h3>
              </div>

              <div className="home-visual-icon">
                <Users size={22} />
              </div>
            </div>

            <div className="home-visual-stat">
              <div className="home-stat-icon">
                <Users size={20} />
              </div>

              <div>
                <small>Employee Management</small>
                <h2>All in one place</h2>
              </div>
            </div>

            <div className="home-progress">

              <div className="home-progress-heading">
                <span>Organized Workspace</span>
                <strong>100%</strong>
              </div>

              <div className="home-progress-track">
                <div />
              </div>

            </div>

            <div className="home-visual-bottom">
              <div><Building2 size={18} /> Departments</div>
              <div><CalendarDays size={18} /> Daily Operations</div>
              <div><FileText size={18} /> Employee Records</div>
            </div>

          </div>

          <div className="home-floating-card">
            <div className="home-floating-icon">
              <CheckCircle2 size={20} />
            </div>

            <div>
              <strong>Workspace Ready</strong>
              <small>Manage your team easily</small>
            </div>
          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="home-features-section" id="features">

        <div className="home-section-heading">
          <span>WHAT WE OFFER</span>

          <h2>Everything Your Team Needs</h2>

          <p>
            Powerful tools to make employee management
            simpler, faster and more organized.
          </p>
        </div>

        <div className="home-features-grid">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div className="home-feature-card" key={index}>

                <div className="home-feature-icon">
                  <Icon size={24} />
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <ArrowRight
                  size={18}
                  className="home-feature-arrow"
                />

              </div>
            );
          })}

        </div>

      </section>

      {/* QUICK ACCESS */}
      <section
        className="home-shortcuts-section"
        id="quick-access"
      >

        <div className="home-shortcuts-heading">

          <div>
            <span>QUICK ACCESS</span>
            <h2>Get Things Done Faster</h2>
          </div>

          <ClockIcon />

        </div>

        <div className="home-shortcuts-grid">

          {shortcuts.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                className="home-shortcut-card"
                key={index}
                onClick={() => navigate(item.path)}
              >

                <div className="home-shortcut-icon">
                  <Icon size={22} />
                </div>

                <div className="home-shortcut-info">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <ArrowRight size={19} />

              </button>
            );
          })}

        </div>

      </section>

      {/* ABOUT */}
      <section className="home-about-section" id="about">

        <div className="home-about-icon">
          <Building2 size={32} />
        </div>

        <div>
          <span>ABOUT WORKSPACE</span>

          <h2>One Workspace. Better Team Management.</h2>

          <p>
            WorkSpace helps businesses keep employee information
            organized, simplify management and make everyday
            operations easier.
          </p>
        </div>

        <button
          className="home-about-btn"
          onClick={() => navigate("/employees")}
        >
          Explore Employees <ArrowRight size={17} />
        </button>

      </section>

      {/* FOOTER */}
      <footer className="home-footer">

        <div>
          <h3>WORKSPACE</h3>
          <p>Making employee management simple and organized.</p>
        </div>

        <span>© 2026 WorkSpace. All rights reserved.</span>

      </footer>

    </div>
  );
};

const ClockIcon = () => (
  <CalendarDays size={25} />
);

export default Home;
