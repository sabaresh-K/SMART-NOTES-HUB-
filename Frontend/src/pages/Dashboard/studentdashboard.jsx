import { useEffect, useState } from "react";
import API from "../../components/api";

function StudentDashboard() {
  const [studentdata, setStudentdata] = useState([]);

  useEffect(() => {
    const getstudent = async () => {
      try {
        const token=localStorage.getItem("token")
        const response = await API.get("/api/users/getstudent",{
          headers:{
            Authorization:`Bearer ${token}`
          }
        }

        );
        console.log(response.data)
        if (response.data.success === true) {
          setStudentdata(response.data.data);
        } 
        else {
          console.log("Failed to fetch ");
        }
      } 
      catch (error) {
        console.log(error.response.data);
      }
    };
    getstudent();
  }, []);

  return (
    <div className="dashboard-page min-h-screen bg-amber-100">
      <h1 className="text-2xl text-bold">This is student dashboard</h1>
      <table className="border-2 border-black">
        <thead>
          <tr>
            <th className="px-4 py-3">S.no</th>
            <th className="px-4 py-3">Student_id</th>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Roll No</th>
            <th className="px-4 py-3">Department</th>
            <th className="px-4 py-3">Year</th>
            <th className="px-4 py-3">Semester</th>
            </tr>
        </thead>
        <tbody>
          {studentdata.map((student, index) => (
            <tr className="border-2 border-black border-b" key={student._id}>
              <td className="px-4 py-3">{index + 1}</td>
              <td className="px-4 py-3">{student._id}</td>
              <td className="px-4 py-3">{student.fullName}</td>
              <td className="px-4 py-3">{student.email}</td>
              <td className="px-4 py-3">{student.rollNo}</td>
              <td className="px-4 py-3">{student.department}</td>
              <td className="px-4 py-3">{student.year}</td>
              <td className="px-4 py-3">{student.semester}</td>
            </tr>
          ))}
        </tbody>
      </table>
     </div>
  );
}

export default StudentDashboard;