import { useState } from "react";

function StaffLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [StaffID, setStaffID] = useState("");
  const [department, setDepartment] = useState("");
  const [Staffsignupcode, setStaffsignupcode] = useState("");
  const [role, setRole] = useState("Staff");
  const [output, setOutput] = useState(null);

  function print() {
    if (!output) return null;
    return (
      <div className="mt-4 p-4 border bg-white">
        <div>name: {output.name}</div>
        <div>Staff ID: {output.StaffID}</div>
        <div>department: {output.department}</div>
        <div>Staff Signup Code: {output.Staffsignupcode}</div>
        <div>role: {output.role}</div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-amber-50 min-h-screen">
      <div className="text-lg font-bold mb-3">this is staff login</div>
      <form onSubmit={(e) => { e.preventDefault(); setOutput({ name, StaffID, department, Staffsignupcode, role }); }} className="flex flex-col gap-3 max-w-md bg-white p-4 border">
        <div className="flex items-center gap-2"><label className="w-36">Name:</label><input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className="border p-2 flex-1" required /></div>
        <div className="flex items-center gap-2"><label className="w-36">Staff ID:</label><input type="text" placeholder="Staff ID" value={StaffID} onChange={(e) => setStaffID(e.target.value)} className="border p-2 flex-1" required /></div>
        <div className="flex items-center gap-2"><label className="w-36">Department:</label><input type="text" placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} className="border p-2 flex-1" required /></div>
        <div className="flex items-center gap-2"><label className="w-36">Staff Signup Code:</label><input type="text" placeholder="Staff Signup Code" value={Staffsignupcode} onChange={(e) => setStaffsignupcode(e.target.value)} className="border p-2 flex-1" required /></div>
        <div className="flex items-center gap-2"><label className="w-36">Role:</label><select value={role} onChange={(e) => setRole(e.target.value)} className="border p-2 flex-1" required><option value="Staff">Staff</option></select></div>
        <div className="flex items-center gap-2"><label className="w-36">Email:</label><input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="border p-2 flex-1" required /></div>
        <div className="flex items-center gap-2"><label className="w-36">Password:</label><input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="border p-2 flex-1" required /></div>
        <button type="submit" className="bg-orange-500 text-white p-2 mt-2">Submit</button>
      </form>

      {print()}
    </div>
  );
}

export default StaffLogin;