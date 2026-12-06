import {Link} from "react-router";
import {useState } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";


function WorkoutsPage({workoutsList,handleCreateWorkout ,date ,setDate,loading,handleDeleteAccount}){

const [name,setName]=useState("");
const [openDeleteWindow,setOpenDeleteWindow]=useState(false);

const[msg,setMsg]=useState("");
const handleCreateWithMsg= async() =>{
const result= await handleCreateWorkout(name);
if (result===true){ setMsg("");    }
else if (result===400){setMsg("name of the workout can not be over 30 characters");}  };




return(  <Container maxWidth="sm">


     <Stack spacing={2}>  {/*gives space between its children */}
           {msg && <Alert severity="error">{msg}</Alert> }
     <TextField label="Text"
                             type="text" // the types are: text,email,password,number,tel,search,url
                             value={name}
                             onChange={  (event)=> setName(event.target.value)   }
                             placeholder="workout name"
                             />
            <Button variant="contained" onClick={()=> handleCreateWithMsg(name)}>
                                            Start a workout
                                        </Button>

<TextField label="Date"  type ="date" value={date} placeholder="date" onChange ={ (event)=>setDate(event.target.value) }
       slotProps={{ inputLabel:{shrink: true} }}
    />
{loading ?  <CircularProgress /> :
              <List>
                                                                                   {/* we use ()=> so onClick doesnt automatically start without the ()=> the functs starts automatically*/}
                  { workoutsList.map(  wk=>
                      <ListItemButton key={wk.id} component={Link} to={`/workouts/${wk.id}`}>

                      <ListItemText primary={wk.name} secondary= { ` ${wk.year}-${wk.month}-${wk.day}` }    />
                      </ListItemButton>    )           }

              </List>     }
              <Button color="error" onClick={() => setOpenDeleteWindow(true)}>Delete account</Button>
                </Stack>
                <Dialog openDeleteWindow={openDeleteWindow} onClose={() => setOpenDeleteWindow(false)}>
                    <DialogTitle>DELETE ACCOUNT</DialogTitle>
                    <DialogContent>
                        <DialogContentText>Deleting your account will permanently delete all your exercises, workouts and sets </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setOpenDeleteWindow(false)}>Cancel</Button>
                        <Button color="error" onClick={handleDeleteAccount}>Confirm</Button>
                    </DialogActions>
                </Dialog>
     </Container> )




    }
    export default WorkoutsPage;