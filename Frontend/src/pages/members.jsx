import { useEffect, useState } from "react";
import API from "../components/api";


function Members() {
     const [staffdata, setStaffdata] = useState([]);
    const [studentdata, setStudentdata] = useState([]);
      
    
    useEffect(() => {

        const getstaff = async () => {
          try {
            const token=localStorage.getItem("token")
            const response = await API.get("/api/users/getstaff",{
              headers:{
                Authorization:`Bearer ${token}`
              }
            });
            console.log(response.data)
            if (response.data.success === true) {
              setStaffdata(response.data.data);
              
            } 
            else {
              console.log("Failed to fetch ");
            }
          } 
          catch (error) {
            console.log(error.response.data);
          }
        };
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
        getstaff();
        getstudent();
      }, []);

      
       


         return (
    <div className="dashboard-page min-h-screen bg-amber-100 flex flex-col gap-10">

    <div>
      <h1 className="text-4xl text-bold">STUDENT TABLE</h1>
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

    <div>
      <h1 className="text-4xl text-bold">STAFF TABLE:</h1>
      <table className="border-2 border-black">
        <thead>
          <tr>

            <th className="px-4 py-3">S.no</th>
             <th className="px-4 py-3">Staff_id</th>
            <th className="px-4 py-3">Name</th>
             <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Staff ID</th>
            <th className="px-4 py-3">Department</th>
            </tr>
        </thead>

        <tbody>
          {staffdata.map((staff, index) => (
            <tr className="border-2 border-black " key={staff._id}>

              <td className="px-4 py-3">{index + 1}</td>
             <td className="px-4 py-3">{staff._id}</td>
              <td className="px-4 py-3">{staff.fullName}</td>
              <td className="px-4 py-3">{staff.email}</td>
              <td className="px-4 py-3">{staff.staffId}</td>
             <td className="px-4 py-3">{staff.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    </div>
  );
}

export default Members;