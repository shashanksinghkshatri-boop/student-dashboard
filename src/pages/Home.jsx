import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUniversity } from "react-icons/fa";
import { FiShield, FiUser, FiLock } from "react-icons/fi";

function Home({ onLogin }) {
  const [role, setRole] = useState("admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (event) => {
    event.preventDefault();

    const isAdminLogin =
      role === "admin" && username === "admin" && password === "admin123";

    const isStudentLogin =
      role === "student" && username === "student" && password === "student123";

    if (isAdminLogin) {
      onLogin({
        role: "admin",
        name: "Admin Officer",
      });

      navigate("/admin");
      return;
    }

    if (isStudentLogin) {
      onLogin({
        role: "student",
        name: "Aarav Sharma",
        studentId: "UNI2026001",
      });

      navigate("/student");
      return;
    }

    setError("Invalid username, password, or role. Please try again.");
  };

  return (
    <div className="home-page">
      <main className="home-content">
        <section className="hero-section">
          <div className="logo-row">
            <div className="logo-icon">
              <FaUniversity />
            </div>

            <div className="logo-text">
              <span>Welcome to</span>
              <strong>Northbridge University</strong>
            </div>
          </div>

          <h1>Modern University ERP Portal</h1>

          <p>
            Manage academic records, assignments, marks, and student progress
            through a clean and secure university portal designed for real
            campus workflows.
          </p>

          <div className="hero-badge">
            <FiShield />
            <span>Role based access for Admins and Students</span>
          </div>
        </section>

        <section className="login-card">
          <h2>Portal Login</h2>
          <p className="section-subtitle">
            Sign in using your assigned university role.
          </p>

          <div className="role-tabs">
            <button
              type="button"
              className={role === "admin" ? "active" : ""}
              onClick={() => setRole("admin")}
            >
              Admin
            </button>

            <button
              type="button"
              className={role === "student" ? "active" : ""}
              onClick={() => setRole("student")}
            >
              Student
            </button>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Username</label>
              <div className="input-with-icon">
                <FiUser />
                <input
                  type="text"
                  placeholder="Enter username"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="input-with-icon">
                <FiLock />
                <input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </div>
            </div>

            {error && <p className="error-message">{error}</p>}

            <button type="submit" className="primary-btn login-btn">
              Login
            </button>
          </form>

          <p className="section-subtitle login-help">
            Admin: admin / admin123 <br />
            Student: student / student123
          </p>
        </section>
      </main>

      <footer className="footer">
        © 2026 Northbridge University. All rights reserved.
      </footer>
    </div>
  );
}

export default Home;