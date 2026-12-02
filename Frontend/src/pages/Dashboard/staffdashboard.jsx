import { useEffect, useState } from "react";
import API from "../../components/api";

function StaffDashboard() {
  const [staffdata, setStaffdata] = useState([]);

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
    getstaff();
  }, []);

  return (
    <div className="dashboard-page min-h-screen bg-amber-100">
      <h1 className="text-2xl text-bold">This is staff dashboard</h1>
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
  );
}

export default StaffDashboard;