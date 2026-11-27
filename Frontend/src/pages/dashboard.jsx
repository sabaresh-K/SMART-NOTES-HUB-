import { useLocation } from "react-router-dom";



function Dashboard() {
    const location=useLocation()
    const user = location.state;

    return ( 
    <>

    <div> this is dashboard page</div>
    
    </>
 );
}

export default Dashboard;