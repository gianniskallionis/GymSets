import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import { Link} from "react-router";
import { blue, pink } from "@mui/material/colors";
function NavBarComp({handleLogOut ,theme,handleChangeTheme}){




   return(<AppBar position="static" >
        <Container maxWidth="sm">
<Toolbar  disableGutters sx={{gap:1.5}}>
<Button variant="contained" color="inherit"  component={Link} to={"/workouts"}  sx={{flex:1,whiteSpace: "nowrap" }}> Workouts </Button>
<Button variant="contained" color="inherit"  component={Link} to={"/exercises"} sx={{flex:1 ,whiteSpace: "nowrap"}} > Exercises </Button>
<Button variant="contained" color="inherit"  onClick={handleLogOut} sx={{flex:1,whiteSpace: "nowrap" }} > Log out </Button>
<Button sx={{ width: 32, height: 32, minWidth: 0, borderRadius: "50%", bgcolor: theme === "blue" ? pink[500] : blue[500], border: "2px solid white" }}
onClick={ ()=>handleChangeTheme(theme=== "blue" ? "pink" : "blue" )  }
>  </Button>
</Toolbar>
</Container>
      </AppBar> )    }


export default NavBarComp ;