import { useParams} from "react-router";
import {useEffect,useState  } from "react";
import {AddSetComp,SetsListComp} from "../components/SetsForm.jsx"
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';



function AWorkoutPage({setWorkoutId,handleDeleteSet,exercisesList,setsList,handleAddSet,token,handleLeaveWorkout,handleDeleteWorkout, handleGetVolume,workoutsList,
    handleUpdateSet,handleRepeatWorkout  }){
const {id}=useParams();
/* the url is "/workouts/:id" so we say i want only the id(ex:"5") instead of everything ex: { id: "5" }
  SAME AS:
const params = useParams();
const id = params.id;
*/
const [volume,setVolume]=useState(null);
useEffect( ()=>{
setWorkoutId(id);
    },[setWorkoutId,id]);



const onGetVolume= async(id)=>{
    const result= await handleGetVolume(id);
    if(result!==null){setVolume(result);}
    }

const workout = workoutsList.find( w=> String(w.id)===String(id) );


return ( <Container maxWidth="sm">
                     <Stack spacing={2}>
<Typography variant="body2"> { workout?  workout.name: workout   }</Typography>
    {/*we use as parameters what is on the RIGHT side of the =  */}
<SetsListComp  onDeleteSet={handleDeleteSet} onUpdateSet={handleUpdateSet} exercisesList={exercisesList} setsList={setsList} />
{/* EVERYTHING THAT IS INSIDE {} MUST COME AS A PARAMETER TO THE FUNCTION */}
<AddSetComp onAddSet= {handleAddSet} token={token}  exercisesList={exercisesList}    />

 <Button  variant ="contained"onClick={handleLeaveWorkout}>
     leave workout
      </Button>

   <Button variant="contained" onClick={ ()=>handleDeleteWorkout(id) }>
        Delete workout
   </Button>
   <Button variant="contained" onClick={ ()=>{ setVolume(null); handleRepeatWorkout(id); } }>
           Repeat workout
      </Button>

  <Button variant="contained" onClick={()=>onGetVolume(id)}>
      Get  volume
      </Button>

  { volume!==null &&(
 Object.keys(volume).length === 0
  ? ( <Typography>No sets done !</Typography>)
         : ( <List>
                         {Object.entries(volume).map( ([k, v]) =>(
                         <ListItem key={k}>
                             <ListItemText primary={ `${k}: ${v.toFixed(2)}` } />
                           </ListItem>) )}
                     </List>
                     )
         )}



 </Stack>
             </Container>)

    }

export default AWorkoutPage;