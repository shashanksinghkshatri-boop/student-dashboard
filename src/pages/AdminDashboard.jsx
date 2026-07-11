import { useState } from "react";
import {
  FaUsers,
  FaTasks,
  FaCheckCircle,
  FaChartLine,
  FaEdit,
  FaTrash,
  FaPlus,
  FaTimes,
} from "react-icons/fa";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const emptyStudentForm = {
  studentId: "",
  name: "",
  department: "",
  semester: "",
  email: "",
  assignment: "",
  marks: "",
  status: "Pending",
  dueDate: "",
};

function AdminDashboard({
  students = [],
  setStudents,
  searchTerm = "",
  onSearch,
  onLogout,
}) {
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState(emptyStudentForm);

  const totalStudents = students.length;
  const assignmentsGiven = students.length;

  const assignmentsSubmitted = students.filter(
    (student) => student.status !== "Pending"
  ).length;

  const averageMarks =
    students.length > 0
      ? Math.round(
          students.reduce((total, student) => total + Number(student.marks), 0) /
            students.length
        )
      : 0;

  const filteredStudents = students.filter((student) => {
    const searchText = searchTerm.toLowerCase();

    return (
      student.name.toLowerCase().includes(searchText) ||
      student.studentId.toLowerCase().includes(searchText)
    );
  });

  const adminMenuItems = [
    { label: "Dashboard", path: "/admin" },
    { label: "Students", path: "/admin" },
    { label: "Assignments", path: "/admin" },
  ];

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const openAddForm = () => {
    setEditingStudent(null);
    setFormData(emptyStudentForm);
    setShowForm(true);
  };

  const openEditForm = (student) => {
    setEditingStudent(student);
    setFormData(student);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingStudent(null);
    setFormData(emptyStudentForm);
  };

  const handleSaveStudent = (event) => {
    event.preventDefault();

    if (editingStudent) {
      const updatedStudents = students.map((student) =>
        student.id === editingStudent.id
          ? {
              ...formData,
              id: editingStudent.id,
              marks: Number(formData.marks),
            }
          : student
      );

      setStudents(updatedStudents);
    } else {
      const newStudent = {
        ...formData,
        id: Date.now(),
        marks: Number(formData.marks),
      };

      setStudents([newStudent, ...students]);
    }

    closeForm();
  };

  const handleDeleteStudent = (studentId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student record?"
    );

    if (confirmDelete) {
      const updatedStudents = students.filter(
        (student) => student.id !== studentId
      );

      setStudents(updatedStudents);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar menuItems={adminMenuItems} onLogout={onLogout} />

      <main className="main-content">
        <Navbar
          title="Admin Dashboard"
          subtitle="Manage students, assignments, marks, and class progress"
          showSearch={true}
          searchValue={searchTerm}
          onSearch={onSearch}
          profileName="Admin Officer"
        />

        <section className="dashboard-grid">
          <div className="card stat-card">
            <div className="stat-icon">
              <FaUsers />
            </div>
            <div>
              <span>Total Students</span>
              <strong>{totalStudents}</strong>
            </div>
          </div>

          <div className="card stat-card">
            <div className="stat-icon">
              <FaTasks />
            </div>
            <div>
              <span>Assignments Given</span>
              <strong>{assignmentsGiven}</strong>
            </div>
          </div>

          <div className="card stat-card">
            <div className="stat-icon">
              <FaCheckCircle />
            </div>
            <div>
              <span>Assignments Submitted</span>
              <strong>{assignmentsSubmitted}</strong>
            </div>
          </div>

          <div className="card stat-card">
            <div className="stat-icon">
              <FaChartLine />
            </div>
            <div>
              <span>Average Marks</span>
              <strong>{averageMarks}%</strong>
            </div>
          </div>
        </section>

        <section className="card">
          <div className="table-header">
            <div>
              <h2 className="section-title">Student Records</h2>
              <p className="section-subtitle">
                Add, edit, delete, assign work, update status, and manage marks.
              </p>
            </div>

            <button type="button" className="primary-btn" onClick={openAddForm}>
              <FaPlus />
              Add Student
            </button>
          </div>

          {filteredStudents.length === 0 ? (
            <div className="empty-state">
              <h3>No students found</h3>
              <p>Add a student or adjust your search to view records.</p>
            </div>
          ) : (
            <div className="table-card">
              <table className="student-table">
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Student Name</th>
                    <th>Department</th>
                    <th>Semester</th>
                    <th>Assignment</th>
                    <th>Marks</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.studentId}</td>
                      <td>{student.name}</td>
                      <td>{student.department}</td>
                      <td>{student.semester}</td>
                      <td>{student.assignment}</td>
                      <td>{student.marks}</td>
                      <td>
                        <span
                          className={`status-badge ${student.status.toLowerCase()}`}
                        >
                          {student.status}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            type="button"
                            className="table-action-btn"
                            onClick={() => openEditForm(student)}
                            aria-label="Edit student"
                          >
                            <FaEdit />
                          </button>

                          <button
                            type="button"
                            className="table-action-btn danger"
                            onClick={() => handleDeleteStudent(student.id)}
                            aria-label="Delete student"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div className="table-header">
              <div>
                <h2 className="section-title">
                  {editingStudent ? "Edit Student" : "Add Student"}
                </h2>
                <p className="section-subtitle">
                  Enter student, assignment, marks, and submission details.
                </p>
              </div>

              <button type="button" className="icon-btn" onClick={closeForm}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSaveStudent}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Student ID</label>
                  <input
                    type="text"
                    name="studentId"
                    value={formData.studentId}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Student Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Department</label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Semester</label>
                  <input
                    type="text"
                    name="semester"
                    value={formData.semester}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Assignment Name</label>
                  <input
                    type="text"
                    name="assignment"
                    value={formData.assignment}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Marks</label>
                  <input
                    type="number"
                    name="marks"
                    value={formData.marks}
                    onChange={handleInputChange}
                    min="0"
                    max="100"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Due Date</label>
                  <input
                    type="text"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleInputChange}
                    placeholder="Example: 25 July 2026"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Submission Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Reviewed">Reviewed</option>
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={closeForm}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-btn">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;