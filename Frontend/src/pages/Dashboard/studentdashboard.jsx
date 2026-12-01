import { useLocation } from "react-router-dom";
import { useState } from "react";

function StudentDashboard() {
    
    const Location=useLocation()
    const userData=Location.state
    return ( 
    <>
    <div> this is dashboard page</div>
    <div>{userData.email}</div>
    
    </>
 )
}

export default StudentDashboard;