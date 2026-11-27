import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { data, useNavigate } from 'react-router-dom';
import { studentLoginSchema, staffLoginSchema, studentRegisterSchema, staffRegisterSchema } from "../components/formData/AuthSchema";


function Auth() {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("student");
  const Navigate=useNavigate()
  const [registered ,setRegistered]=useState("")
  const schema = mode === "login" ? (role === "student" ? studentLoginSchema : staffLoginSchema) : (role === "student" ? studentRegisterSchema : staffRegisterSchema);
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  function onSubmit(data) {
    if (mode === "register") {
      setRegistered(data);
      alert("Register Successful");
    } else {
      if (registered && registered.email === data.email && registered.password === data.password) {
        alert("Login Successful");
        Navigate("/dashboard", {
          state: registered
        });
      } else {
        alert("Enter the valid Email and Password");
      }
    }
  }
  
  

  return (
  
    <div className="auth-container  ">
      <div className="auth-card">
        <h1 className="app-title">Smart Notes Hub</h1>

        <div className="auth-switch-group">
          <button type="button" className={mode === "login" ? "auth-btn active-btn" : "auth-btn"} onClick={() => setMode("login")}>Login</button>
          <button type="button" className={mode === "register" ? "auth-btn active-btn" : "auth-btn"} onClick={() => setMode("register")}>Register</button>
        </div>
        
        <div className="auth-switch-group">
          <button type="button" className={role === "student" ? "role-btn active-btn" : "role-btn"} onClick={() => setRole("student")}>Student</button>
          <button type="button" className={role === "staff" ? "role-btn active-btn" : "role-btn"} onClick={() => setRole("staff")}>Staff</button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
          <h2 className="auth-title">{role} {mode}</h2>

          {mode === "register" && <div><input type="text" className="auth-input" placeholder="enter full name" {...register("fullName")} />
          <p className="error-text">{errors.fullName?.message}</p></div>}

          <div><input type="text" className="auth-input" placeholder="enter email" {...register("email")} />
          <p className="error-text">{errors.email?.message}</p></div>

          {mode === "register" && role === "student" && <div><input type="text" className="auth-input" placeholder="enter roll number" {...register("rollNo")} />
          <p className="error-text">{errors.rollNo?.message}</p></div>}

          {mode === "register" && role === "student" && <div><input type="text" className="auth-input" placeholder="enter department" {...register("department")} />
          <p className="error-text">{errors.department?.message}</p></div>}

          {mode === "register" && role === "student" && <div><input type="text" className="auth-input" placeholder="enter year" {...register("year")} />
          <p className="error-text">{errors.year?.message}</p></div>}

          {mode === "register" && role === "student" && <div><input type="text" className="auth-input" placeholder="enter semester" {...register("semester")} />
          <p className="error-text">{errors.semester?.message}</p></div>}

          {mode === "register" && role === "staff" && <div><input type="text" className="auth-input" placeholder="enter staff id" {...register("staffId")} />
          <p className="error-text">{errors.staffId?.message}</p></div>}

          {mode === "register" && role === "staff" && <div><input type="text" className="auth-input" placeholder="enter department" {...register("department")} />
          <p className="error-text">{errors.department?.message}</p></div>}

          {mode === "register" && role === "staff" && <div><input type="text" className="auth-input" placeholder="enter staff signup code" {...register("staffSignupCode")} />
          <p className="error-text">{errors.staffSignupCode?.message}</p></div>}

          <div><input type="password" className="auth-input" placeholder="enter password" {...register("password")} />
          <p className="error-text">{errors.password?.message}</p></div>


          <button type="submit" className="auth-submit-btn">{mode === "login" ? "Login" : "register"}</button>
        </form>
      </div>
    </div>
   
  );
}

export default Auth;