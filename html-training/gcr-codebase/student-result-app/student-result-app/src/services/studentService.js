// All API calls to JSON Server live here (CRUD with fetch)
const API_URL = "http://localhost:3001/students";

// READ - get all students
export async function getStudents() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("Failed to load students");
  return response.json();
}

// CREATE - add a new student
export async function addStudent(student) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  if (!response.ok) throw new Error("Failed to add student");
  return response.json();
}

// UPDATE - edit an existing student
export async function updateStudent(id, student) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  if (!response.ok) throw new Error("Failed to update student");
  return response.json();
}

// DELETE - remove a student
export async function deleteStudent(id) {
  const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!response.ok) throw new Error("Failed to delete student");
}
