import React, { useState } from "react";

// Used for BOTH Add and Edit.
// If `student` is passed -> Edit mode (fields pre-filled).
// If `student` is null   -> Add mode (fields empty).
function StudentForm({ student, onSave, onCancel }) {
  const [name, setName] = useState(student ? student.name : "");
  const [section, setSection] = useState(student ? student.section : "");
  const [marks, setMarks] = useState(student ? student.marks : "");
  const [grade, setGrade] = useState(student ? student.grade : "");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Optional extra: basic validation
    if (!name.trim() || !section.trim() || marks === "" || !grade.trim()) {
      setError("All fields are required.");
      return;
    }
    if (Number(marks) < 0 || Number(marks) > 100) {
      setError("Marks must be between 0 and 100.");
      return;
    }

    onSave({
      name: name.trim(),
      section: section.trim(),
      marks: Number(marks),
      grade: grade.trim(),
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{student ? "Edit Student" : "Add Student"}</h2>

      {error && <p className="error">{error}</p>}

      <label>Name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} />

      <label>Section</label>
      <input value={section} onChange={(e) => setSection(e.target.value)} />

      <label>Marks</label>
      <input
        type="number"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />

      <label>Grade</label>
      <input value={grade} onChange={(e) => setGrade(e.target.value)} />

      <div className="toolbar">
        <button type="submit">{student ? "Save Changes" : "Add Student"}</button>
        <button type="button" className="secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default StudentForm;
