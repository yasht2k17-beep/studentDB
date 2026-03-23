import { useEffect, useState } from "react"

export default function StudentDetails({ id }) {
  const [student, setStudent] = useState(null)

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/students/${id}`)
      .then(res => res.json())
      .then(data => setStudent(data))
  }, [id])

  if (!student) return <p style={{ color: "gray", fontFamily: "Courier New, monospace" }}>Loading...</p>

  return (
    <div style={{ background: "black", border: "2px solid red", padding: "20px", marginTop: "10px" }}>
      <h3 style={{ color: "red", margin: "0 0 16px", fontFamily: "Courier New, monospace", textTransform: "uppercase" }}>
        Details
      </h3>
      <div style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>

        <img
          src={`http://127.0.0.1:8000/students/${id}/photo`}
          width={130} height={150}
          style={{ border: "2px solid red", objectFit: "cover", flexShrink: 0 }}
        />

        <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "10px 24px", alignContent: "start", fontFamily: "Courier New, monospace" }}>
          {[
            ["Name", student.name],
            ["Age", student.age],
            ["Roll No.", student.roll_no],
            ["Email", student.email],
            ["Phone", student.phone_no],
          ].map(([label, value]) => (
            <>
              <span style={{ color: "red", fontSize: "0.9rem" }}>{label}</span>
              <span style={{ color: "white" }}>{value}</span>
            </>
          ))}
        </div>

      </div>
    </div>
  )
}