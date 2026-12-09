import axios from "axios"

 const API= axios.create({
    baseURL:"https://smart-notes-hub-uw3g.vercel.app"
 })
 export default API;