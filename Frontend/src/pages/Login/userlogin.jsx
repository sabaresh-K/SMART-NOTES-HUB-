import { useState } from "react";

function UserLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [rollno, setRollno] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [role, setRole] = useState("Student");
  const [output, setOutput] = useState(null);

  function print() {
    if (!output) return null;
    return (
      <div className="mt-4 p-4 border bg-white">
        <div>name: {output.name}</div>
        <div>rollno: {output.rollno}</div>
        <div>department: {output.department}</div>
        <div>year: {output.year}</div>
        <div>role: {output.role}</div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-amber-50 min-h-screen">
      <div className="text-lg font-bold mb-3">this is user login</div>
      <form onSubmit={(e) => { e.preventDefault(); setOutput({ name, rollno, department, year, role }); }} className="flex flex-col gap-3 max-w-md bg-white p-4 border">
        <div className="flex items-center gap-2"><label className="w-28">Name:</label><input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="border p-2 flex-1" required /></div>
        <div className="flex items-center gap-2"><label className="w-28">Roll No:</label><input type="text" placeholder="Roll No" value={rollno} onChange={(e) => setRollno(e.target.value)} className="border p-2 flex-1" required /></div>
        <div className="flex items-center gap-2"><label className="w-28">Department:</label><input type="text" placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} className="border p-2 flex-1" required /></div>
        <div className="flex items-center gap-2"><label className="w-28">Year:</label><input type="text" placeholder="Year" value={year} onChange={(e) => setYear(e.target.value)} className="border p-2 flex-1" required /></div>
        <div className="flex items-center gap-2"><label className="w-28">Role:</label><select value={role} onChange={(e) => setRole(e.target.value)} className="border p-2 flex-1" required><option value="Student">Student</option></select></div>
        <div className="flex items-center gap-2"><label className="w-28">Email:</label><input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="border p-2 flex-1" required /></div>
        <div className="flex items-center gap-2"><label className="w-28">Password:</label><input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="border p-2 flex-1" required /></div>
        <button type="submit" className="bg-orange-500 text-white p-2 mt-2">Submit</button>
      </form>

      {print()}
    </div>
  );
}

export default UserLogin;