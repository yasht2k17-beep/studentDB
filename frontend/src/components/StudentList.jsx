import { useEffect, useState } from "react"
import StudentDetails from "./StudentDetails"

export default function StudentList({ refresh }) {
  const [students, setStudents] = useState([])
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetch("http://127.0.0.1:8000/students/")
      .then(res => res.json())
      .then(data => setStudents(data))
  }, [refresh])

  const deleteStudent = async (id) => {
    await fetch(`http://127.0.0.1:8000/students/${id}`, { method: "DELETE" })
    setStudents(students.filter(s => s.id !== id))
    if (selected === id) setSelected(null)
  }

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto" }}>
      <h2 style={{ borderBottom: "2px solid red", paddingBottom: "8px", color: "white", fontFamily: "Courier New, monospace" }}>
        All Students
      </h2>
      {students.length === 0 && <p style={{ color: "gray" }}>No students found.</p>}
      {students.map((s, index) => (
        <div key={s.id} style={{
          background: "#111",
          border: selected === s.id ? "2px solid red" : "2px solid darkred",
          margin: "10px 0", padding: "14px 18px",
          display: "flex", justifyContent: "space-between", alignItems: "center"
        }}>
          <p style={{ margin: 0, fontSize: "1rem", fontFamily: "Courier New, monospace" }}>
            <span style={{ color: "red", fontWeight: "bold" }}>{index + 1}. </span>
            <span style={{ fontWeight: "600", color: "white" }}>{s.name}</span>
            <span style={{ color: "gray", marginLeft: "10px" }}>Age: {s.age}</span>
          </p>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              onClick={() => setSelected(selected === s.id ? null : s.id)}
              style={{ background: "red", color: "white", border: "2px solid red", padding: "5px 14px", cursor: "pointer", fontFamily: "Courier New, monospace" }}
            >
              {selected === s.id ? "Hide" : "View"}
            </button>
            <button
              onClick={() => deleteStudent(s.id)}
              style={{ background: "black", color: "red", border: "2px solid red", padding: "5px 14px", cursor: "pointer", fontFamily: "Courier New, monospace" }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
      {selected && <StudentDetails id={selected} />}
    </div>
  )
}