import { useState } from "react"

export default function AddStudent({ onSuccess }) {
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [roll, setRoll] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [file, setFile] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) { alert("Please select an image!"); return }

    const formData = new FormData()
    formData.append("name", name)
    formData.append("age", age)
    formData.append("roll_no", roll)
    formData.append("email", email)
    formData.append("phone_no", phone)
    formData.append("photo", file)

    const res = await fetch("http://127.0.0.1:8000/students/", { method: "POST", body: formData })
    if (!res.ok) { alert("Error adding student"); return }
    alert("Student Added!")
    onSuccess()
  }

  const inputStyle = {
    width: "100%", padding: "8px", marginBottom: "10px",
    background: "black", border: "2px solid darkred",
    color: "white", fontSize: "0.95rem",
    fontFamily: "Courier New, monospace", boxSizing: "border-box"
  }

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto 30px", background: "black", padding: "24px", border: "2px solid red" }}>
      <h3 style={{ color: "red", marginBottom: "16px", fontFamily: "Courier New, monospace" }}>Add New Student</h3>
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" style={inputStyle} onChange={e => setName(e.target.value)} />
        <input type="number" placeholder="Age" style={inputStyle} onChange={e => setAge(e.target.value)} />
        <input placeholder="Roll No." style={inputStyle} onChange={e => setRoll(e.target.value)} />
        <input placeholder="Email" style={inputStyle} onChange={e => setEmail(e.target.value)} />
        <input placeholder="Phone" style={inputStyle} onChange={e => setPhone(e.target.value)} />
        <input type="file" style={{ ...inputStyle, padding: "6px" }} onChange={e => setFile(e.target.files[0])} />
        <button type="submit" style={{
          width: "100%", padding: "10px", background: "red",
          color: "white", border: "2px solid red", fontSize: "1rem",
          cursor: "pointer", fontFamily: "Courier New, monospace"
        }}>
          Submit
        </button>
      </form>
    </div>
  )
}