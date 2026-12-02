import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from 'react-router-dom';
import { studentLoginSchema, staffLoginSchema, studentRegisterSchema, staffRegisterSchema } from "../components/formData/AuthSchema";
import { toast } from "react-toastify";
import API from "../components/api"


function Auth() {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("student");
  const Navigate=useNavigate()
  const schema = mode === "login" ? (role === "student" ? studentLoginSchema : staffLoginSchema) : (role === "student" ? studentRegisterSchema : staffRegisterSchema);
  const { register, handleSubmit, formState: { errors } } = useForm(
    { resolver: zodResolver(schema) 
    });
  
    const onSubmit = async (data) => {
    if (mode === "login" && role === "student") {
      try {
        const response = await API.post("/api/users/loginstudent", data)
        console.log(response.data)
        if (response.data.success===true) {
          toast.success("login successful")
          localStorage.setItem("token", response.data.token)
          Navigate("/studentdashboard", {
            state: response.data
          })
        }
      } 
      catch (error) {
        toast.error(error.response.data.message )
      }
    }

    else if (mode === "login" && role === "staff") {
      try {
        const response = await API.post("/api/users/loginstaff", data)
        if (response.data.success===true ) {
          toast.success("login successful")
         localStorage.setItem("token", response.data.token)
          Navigate("/staffdashboard", {
            state: response.data
          })
        }
      } 
      catch (error) {
        toast.error(error.response.data.message )
      }
    }

    else if (mode === "register" && role === "student") {
      try {
        const response = await API.post("/api/users/registerstudent", data)
        if (response.data.success===true) {
          toast.success("registered successfully, please login")
          
        }
      } 
      catch (error) {
        toast.error(error.response.data.message )
      }
    }

    else if (mode === "register" && role === "staff") {
      try {
        const response = await API.post("/api/users/registerstaff", data)
        if (response.data.success===true) {
          toast.success("registered successfully, please login")

        }
      } 
      catch (error) {
        toast.error(error.response.data.message)
      }
    }
  }

  return (
  
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-lg ">
        <h1 className="text-2xl font-bold text-center mb-4">Smart Notes Hub</h1>

        <div className=" flex gap-2 mb-3">
          <button type="button" className={mode === "login" ? "flex-1 py-1 rounded bg-cyan-100  text-black " : "flex-1 py-1 rounded bg-gray-200"} onClick={() => setMode("login")}>Login</button>
          <button type="button" className={mode === "register" ? "flex-1 py-1 rounded bg-cyan-100 text-black " : "flex-1 py-1 rounded bg-gray-200"} onClick={() => setMode("register")}>Register</button>
        </div>
        
        <div className=" flex gap-2 mb-3">
          <button type="button" className={role === "student" ? "flex-1 py-1 rounded bg-cyan-100  text-black" : "flex-1 py-1 rounded bg-gray-200"} onClick={() => setRole("student")}>Student</button>
          <button type="button" className={role === "staff" ? "flex-1 py-1 rounded bg-cyan-100  text-black" : "flex-1 py-1 rounded bg-gray-200"} onClick={() => setRole("staff")}>Staff</button>
        </div>

        <form className="flex flex-col gap-2" onSubmit={handleSubmit(onSubmit)}>
          <h2 className="text-lg font-semibold capitalize">{role} {mode}</h2>

          {mode === "register" && <div><input type="text" className="w-full border rounded px-2 py-1" placeholder="enter full name" {...register("fullName")} />
          <p className="text-red-500 text-sm">{errors.fullName?.message}</p></div>}

          <div><input type="text" className="w-full border rounded px-2 py-1" placeholder="enter email" {...register("email")} />
          <p className="text-red-500 text-sm">{errors.email?.message}</p></div>

          {mode === "register" && role === "student" && <div><input type="text" className="w-full border rounded px-2 py-1" placeholder="enter roll number" {...register("rollNo")} />
          <p className="text-red-500 text-sm">{errors.rollNo?.message}</p></div>}

          {mode === "register" && role === "student" && <div><input type="text" className="w-full border rounded px-2 py-1" placeholder="enter department" {...register("department")} />
          <p className="text-red-500 text-sm">{errors.department?.message}</p></div>}

          {mode === "register" && role === "student" && <div><input type="text" className="w-full border rounded px-2 py-1" placeholder="enter year" {...register("year")} />
          <p className="text-red-500 text-sm">{errors.year?.message}</p></div>}

          {mode === "register" && role === "student" && <div><input type="text" className="w-full border rounded px-2 py-1" placeholder="enter semester" {...register("semester")} />
          <p className="text-red-500 text-sm">{errors.semester?.message}</p></div>}

          {mode === "register" && role === "staff" && <div><input type="text" className="w-full border rounded px-2 py-1" placeholder="enter staff id" {...register("staffId")} />
          <p className="text-red-500 text-sm">{errors.staffId?.message}</p></div>}

          {mode === "register" && role === "staff" && <div><input type="text" className="w-full border rounded px-2 py-1" placeholder="enter department" {...register("department")} />
          <p className="text-red-500 text-sm">{errors.department?.message}</p></div>}

          {mode === "register" && role === "staff" && <div><input type="text" className="w-full border rounded px-2 py-1" placeholder="enter staff signup code" {...register("staffSignupCode")} />
          <p className="text-red-500 text-sm">{errors.staffSignupCode?.message}</p></div>}

          <div><input type="password" className="w-full border rounded px-2 py-1" placeholder="enter password" {...register("password")} />
          <p className="text-red-500 text-sm">{errors.password?.message}</p></div>


          <button type="submit" className="w-full bg-blue-600 text-white py-1 rounded">{mode === "login" ? "Login" : "register"}</button>
        </form>
      </div>
    </div>
   
  );
}

export default Auth;