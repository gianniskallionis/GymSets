import {RegisterComp} from "../components/RegisterLogin.jsx"
import { Link} from "react-router";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import {useState } from "react";
import Alert from "@mui/material/Alert";
function RegisterPage({handleRegister}){

const[msg,setMsg]=useState("");
const handleRegisterWithErrorMsg= async(payload) =>{
const result= await handleRegister(payload);
    if (result===400){setMsg("User with this username Already exists");} return result; }

  return (<Box sx={{  display:"flex" , flexDirection:"column" , justifyContent:"Center" , gap:2}}>
<RegisterComp onRegister={handleRegisterWithErrorMsg} />
<Button  variant="contained" component={Link} to={"/login"}  sx={ {alignSelf:"center"}} >I already have an account </Button>
    {msg && <Alert severity="error">{msg}</Alert> }
     </Box> )}

export default RegisterPage;


