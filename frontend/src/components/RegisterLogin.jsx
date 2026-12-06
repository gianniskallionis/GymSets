import {useState } from "react"
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Alert from "@mui/material/Alert";
function RegisterComp ({onRegister}) {


const [username,setUsername]= useState(""); // we use useState so changes on the username(only with setUsername) show on screen instantly
const [password,setPassword]= useState("");



const  handleSubmitRegister=  async()=>{
    if(username &&password){
        let payload={ username:username,password:password }
    const register_response= await onRegister(payload)
    if(register_response===true){
        setUsername("");
        setPassword("");
        } } }


    return (

         <Container maxWidth="sm">
             <Stack spacing={2}>
             <TextField label="Username"
             type="text" // the types are: text,email,password,number,tel,search,url
             value={username}
             onChange={  (event)=> setUsername(event.target.value)   }

             />
            <TextField label="password"
            type="password"
            value={password}

            onChange={ (event)=> setPassword(event.target.value)   }
            />
            <Button  variant="contained" onClick={handleSubmitRegister}>
                Register
            </Button>

               </Stack>
             </Container>  )
    }

function LoginComp({onLogin}){
    const [username,setUsername]= useState("");
    const [password,setPassword]= useState("");
    const [loginFlag,setLoginFlag]=useState(false);

    const  handleSubmitLogin=  async()=>{
        if(username &&password){
            let payload={ username:username,password:password }
        const login_response= await onLogin(payload)
        if(login_response){
            setUsername("");
            setPassword("");
            setLoginFlag(false);
            }else{setLoginFlag(true);} } }

        return(
                     <Container maxWidth="sm">
                     <Stack spacing={2}>
             <TextField label="Username"
                         type="text" // the types are: text,email,password,number,tel,search,url
                         value={username}
                         onChange={  (event)=> setUsername(event.target.value)   }

                         />
                        <TextField label="Password"
                        type="password"
                        value={password}
                        placeholder="password"
                        onChange={ (event)=> setPassword(event.target.value)   }
                        />
                <Button  variant="contained" onClick={handleSubmitLogin}>
                                Login
                            </Button>
                               {loginFlag && <Alert severity="error">incorrect username or password </Alert>}
                    </Stack>
                    </Container>   )


    }



    export {RegisterComp,LoginComp} ;
