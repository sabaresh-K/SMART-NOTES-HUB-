import { BrowserRouter, Routes, Route } from "react-router-dom"
import Auth from "./pages/Auth"
import "./App.css";
import StaffDashboard from "./pages/Dashboard/staffdashboard";
import StudentDashboard from "./pages/Dashboard/studentdashboard";
import AskAi from "./pages/askAI";
import Members from "./pages/members";
import { ToastContainer } from "react-toastify";


function App() {
  return <BrowserRouter>
    <ToastContainer position="top-right" autoClose={3000} />
    <Routes>
      <Route path="/" element={<Auth />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/staffdashboard" element={<StaffDashboard/>} />
        <Route path="/studentdashboard" element={<StudentDashboard />} />
        <Route path="/askai" element={<AskAi />} />
        <Route path="/members" element={<Members/>}/>
    </Routes>
  </BrowserRouter>
}

export default App;