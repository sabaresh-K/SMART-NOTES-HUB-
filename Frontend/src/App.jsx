import { BrowserRouter, Routes, Route } from "react-router-dom"
import Auth from "./pages/Auth"
import "./App.css";
import Dashboard from "./pages/dashboard";
import AskAi from "./pages/askAI";
import { ToastContainer } from "react-toastify";

function App() {
  return <BrowserRouter>
    <ToastContainer position="top-right" autoClose={3000} />
    <Routes>
      <Route path="/" element={<Auth />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/askai" element={<AskAi />} />
    </Routes>
  </BrowserRouter>
}

export default App;