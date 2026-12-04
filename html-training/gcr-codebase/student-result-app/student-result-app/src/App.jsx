import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  // mode decides which screen is visible: "list" | "form" | "details"
  const [mode, setMode] = useState("list");

  // READ
  const handleLoad = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      alert("Could not load students. Is JSON Server running on port 3001?");
    }
  };

  // Open empty form
  const handleAddClick = () => {
    setSelectedStudent(null);
    setMode("form");
  };

  // Open form pre-filled
  const handleEditClick = (student) => {
    setSelectedStudent(student);
    setMode("form");
  };

  const handleViewClick = (student) => {
    setSelectedStudent(student);
    setMode("details");
  };

  // CREATE or UPDATE (decided by whether a student is selected)
  const handleSave = async (formData) => {
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, formData);
        alert("Student updated! Click 'Load Students' to refresh.");
      } else {
        await addStudent(formData);
        alert("Student added! Click 'Load Students' to refresh.");
      }
      setSelectedStudent(null);
      setMode("list");
    } catch (err) {
      alert("Something went wrong while saving.");
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      await deleteStudent(id);
      alert("Student deleted! Click 'Load Students' to refresh.");
    } catch (err) {
      alert("Could not delete student.");
    }
  };

  const goToList = () => {
    setSelectedStudent(null);
    setMode("list");
  };

  return (
    <div className="container">
      <h1>Student Result Management System</h1>

      {mode === "list" && (
        <StudentList
          students={students}
          onLoad={handleLoad}
          onAdd={handleAddClick}
          onEdit={handleEditClick}
          onDelete={handleDelete}
          onView={handleViewClick}
        />
      )}

      {mode === "form" && (
        <StudentForm
          student={selectedStudent}
          onSave={handleSave}
          onCancel={goToList}
        />
      )}

      {mode === "details" && selectedStudent && (
        <StudentDetails student={selectedStudent} onBack={goToList} />
      )}
    </div>
  );
}

export default App;
