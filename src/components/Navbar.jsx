import { FiBell, FiSearch, FiUser } from "react-icons/fi";

function Navbar({
  title,
  subtitle,
  showSearch = false,
  searchValue = "",
  onSearch,
  profileName = "User",
}) {
  return (
    <header className="navbar">
      <div>
        <h1 className="section-title">{title}</h1>
        <p className="section-subtitle">{subtitle}</p>
      </div>

      <div className="nav-actions">
        {showSearch && (
          <div className="search-box">
            <FiSearch />
            <input
              type="text"
              placeholder="Search by name or ID"
              value={searchValue}
              onChange={(event) => onSearch(event.target.value)}
            />
          </div>
        )}

        <button className="icon-btn" type="button" aria-label="Notifications">
          <FiBell />
        </button>

        <div className="profile-chip">
          <FiUser />
          <span>{profileName}</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;