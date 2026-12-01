import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import { Link} from "react-router";
function NavBarComp({handleLogOut}){




   return(<AppBar position="static" >
        <Container maxWidth="sm">
<Toolbar  disableGutters sx={{gap:2 }}>
<Button variant="contained" color="inherit"  component={Link} to={"/workouts"}  sx={{flex:1 }}> Workouts </Button>
<Button variant="contained" color="inherit"  component={Link} to={"/exercises"} sx={{flex:1 }} > Exercises </Button>
<Button variant="contained" color="inherit"  onClick={handleLogOut} sx={{flex:1 }} > Log out </Button>
</Toolbar>
</Container>
      </AppBar> )    }


export default NavBarComp ;