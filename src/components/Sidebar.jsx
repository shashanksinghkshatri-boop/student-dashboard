import { NavLink } from "react-router-dom";
import {
  FaUniversity,
  FaTachometerAlt,
  FaUsers,
  FaTasks,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar({ menuItems, onLogout }) {
  const getIcon = (label) => {
    if (label === "Dashboard") return <FaTachometerAlt />;
    if (label === "Students") return <FaUsers />;
    if (label === "Assignments") return <FaTasks />;
    return <FaTachometerAlt />;
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <FaUniversity />
        </div>

        <div>
          <span>Northbridge</span>
          <strong>University ERP</strong>
        </div>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <NavLink key={item.label} to={item.path} className="sidebar-link">
            {getIcon(item.label)}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <button type="button" className="logout-btn" onClick={onLogout}>
        <FaSignOutAlt />
        <span>Logout</span>
      </button>
    </aside>
  );
}

export default Sidebar;