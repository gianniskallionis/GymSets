import {LoginComp} from "../components/RegisterLogin.jsx"
import { Link} from "react-router";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
function LoginPage({ onLogin,loginFlag}){


return (    <Container maxWidth="sm">
    <Stack spacing={2}>
<LoginComp onLogin={onLogin}  loginFlag={loginFlag} />

<Button  variant="contained" component={Link} to={"/register"}  sx={ {alignSelf:"center"}}>I dont have an account </Button>

    </Stack>
    </Container>)}

export default LoginPage ;












