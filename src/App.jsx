import { useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import studentsData from "./data/students";

function ProtectedRoute({ user, allowedRole, children }) {
  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  const [user, setUser] = useState(null);
  const [students, setStudents] = useState(studentsData);
  const [searchTerm, setSearchTerm] = useState("");

  const handleLogout = () => {
    setUser(null);
    setSearchTerm("");
  };

  const loggedInStudent = students.find(
    (student) => student.studentId === user?.studentId
  );

  return (
    <Routes>
      <Route path="/" element={<Home onLogin={setUser} />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute user={user} allowedRole="admin">
            <AdminDashboard
              students={students}
              setStudents={setStudents}
              searchTerm={searchTerm}
              onSearch={setSearchTerm}
              onLogout={handleLogout}
            />
          </ProtectedRoute>
        }
      />

      <Route
        path="/student"
        element={
          <ProtectedRoute user={user} allowedRole="student">
            <StudentDashboard
              student={loggedInStudent}
              onLogout={handleLogout}
            />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;