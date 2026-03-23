import { useState } from "react"
import StudentList from "./components/StudentList"
import AddStudent from "./components/AddStudent"

function App() {
  const [refresh, setRefresh] = useState(false)
  const [showForm, setShowForm] = useState(false)

  return (
    <div style={{ minHeight: "100vh", background: "black", color: "white", fontFamily: "Courier New, monospace", padding: "30px" }}>
      <h1 style={{ textAlign: "center", fontSize: "2rem", marginBottom: "24px", color: "white", borderBottom: "2px solid red", paddingBottom: "12px" }}>
        Student Database
      </h1>

      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{ background: showForm ? "darkred" : "red", color: "white", border: "2px solid red", padding: "8px 22px", cursor: "pointer", fontSize: "1rem", fontFamily: "Courier New, monospace" }}
        >
          {showForm ? "Close Form" : "+ Add Student"}
        </button>
      </div>

      {showForm && (
        <AddStudent onSuccess={() => { setShowForm(false); setRefresh(!refresh) }} />
      )}
      <StudentList refresh={refresh} />
    </div>
  )
}
export default App