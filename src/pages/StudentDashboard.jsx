import {
  FaUserGraduate,
  FaBookOpen,
  FaClipboardCheck,
  FaChartLine,
  FaCalendarAlt,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function StudentDashboard({ student, onLogout }) {
  const studentMenuItems = [{ label: "Dashboard", path: "/student" }];

  if (!student) {
    return (
      <div className="app-layout">
        <Sidebar menuItems={studentMenuItems} onLogout={onLogout} />

        <main className="main-content">
          <div className="card empty-state">
            <h2>No student data found</h2>
            <p>Please login again to view your student dashboard.</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <Sidebar menuItems={studentMenuItems} onLogout={onLogout} />

      <main className="main-content">
        <Navbar
          title="Student Dashboard"
          subtitle="View your academic profile, assignments, marks, and progress"
          showSearch={false}
          profileName={student.name}
        />

        <section className="card student-welcome-card">
          <div>
            <p className="section-subtitle">Welcome back</p>
            <h2 className="section-title">{student.name}</h2>
            <p className="section-subtitle">
              Your university records are shown below in read-only mode.
            </p>
          </div>

          <div className="stat-icon">
            <FaUserGraduate />
          </div>
        </section>

        <section className="student-info-grid">
          <div className="card info-card">
            <div className="stat-icon">
              <FaUserGraduate />
            </div>
            <h3>Student Profile</h3>
            <p>
              <strong>Student ID:</strong> {student.studentId}
            </p>
            <p>
              <strong>Department:</strong> {student.department}
            </p>
            <p>
              <strong>Semester:</strong> {student.semester}
            </p>
            <p>
              <strong>Email:</strong> {student.email}
            </p>
          </div>

          <div className="card info-card">
            <div className="stat-icon">
              <FaBookOpen />
            </div>
            <h3>Assignments</h3>
            <p>
              <strong>Assignment:</strong> {student.assignment}
            </p>
            <p>
              <strong>Submission Status:</strong>{" "}
              <span className={`status-badge ${student.status.toLowerCase()}`}>
                {student.status}
              </span>
            </p>
          </div>

          <div className="card info-card">
            <div className="stat-icon">
              <FaClipboardCheck />
            </div>
            <h3>Marks</h3>
            <p>
              <strong>Subject:</strong> {student.assignment}
            </p>
            <p>
              <strong>Marks:</strong> {student.marks} / 100
            </p>
          </div>

          <div className="card info-card">
            <div className="stat-icon">
              <FaChartLine />
            </div>
            <h3>Overall Percentage</h3>
            <p>
              <strong>{student.marks}%</strong>
            </p>
            <p>Based on current assignment performance.</p>
          </div>

          <div className="card info-card">
            <div className="stat-icon">
              <FaCalendarAlt />
            </div>
            <h3>Recent Assignment</h3>
            <p>
              <strong>Latest Assignment:</strong> {student.assignment}
            </p>
            <p>
              <strong>Due Date:</strong> {student.dueDate}
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <span className={`status-badge ${student.status.toLowerCase()}`}>
                {student.status}
              </span>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default StudentDashboard;