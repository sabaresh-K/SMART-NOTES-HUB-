import {BrowserRouter,Routes,Route} from "react-router-dom"
import Auth from "./pages/Auth"
import "./App.css";
import Dashboard from "./pages/dashboard";

function App() {
  return <BrowserRouter>
    <Routes>
      <Route path="/auth" element={<Auth/>} />
      <Route path="/dashboard" element={<Dashboard/>} />

    </Routes>
  </BrowserRouter>
}

export default App;