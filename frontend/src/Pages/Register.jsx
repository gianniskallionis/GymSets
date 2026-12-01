import {RegisterComp} from "../components/RegisterLogin.jsx"
import { Link} from "react-router";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
function RegisterPage({handleRegister}){


  return (<Box sx={{  display:"flex" , flexDirection:"column" , justifyContent:"Center" , gap:2}}>
<RegisterComp onRegister={handleRegister} />
<Button  variant="contained" component={Link} to={"/login"}  sx={ {alignSelf:"center"}} >I already have an account </Button>
     </Box> )}

export default RegisterPage;


