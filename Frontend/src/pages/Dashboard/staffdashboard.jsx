import { useLocation } from "react-router-dom";
import { useState } from "react";

function StaffDashboard() {
    
    const Location=useLocation()
    const userData=Location.state
    return ( 
    <>
    <div> this is dashboard page</div>
    <div>{userData.email}</div>
    </>
 )
}

export default StaffDashboard;