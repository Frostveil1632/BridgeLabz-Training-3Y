import React from "react";

// Simple read-only view of one student
function StudentDetails({ student, onBack }) {
  return (
    <div>
      <h2>Student Result</h2>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Section:</strong> {student.section}</p>
      <p><strong>Marks:</strong> {student.marks}</p>
      <p><strong>Grade:</strong> {student.grade}</p>
      <button onClick={onBack}>Back to List</button>
    </div>
  );
}

export default StudentDetails;
