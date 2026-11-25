import {BrowserRouter,Routes,Route} from "react-router-dom"
import UserLogin from "./pages/Login/userlogin";
import StaffLogin from "./pages/Login/stafflogin";
import "./App.css";

function App() {
  return <BrowserRouter>
    <Routes>
      <Route path="/userlogin" element={<UserLogin/>} />
      <Route path="/stafflogin" element={<StaffLogin />} />
    </Routes>
  </BrowserRouter>
}

export default App;