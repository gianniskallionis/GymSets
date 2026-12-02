import muscles from "../Muscles.js";
import {useState } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField"
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from '@mui/material/MenuItem';
import Stack from "@mui/material/Stack";
function  ExerciseFormComp({onAddExercise}) {


const [exerciseName,setExerciseName]=useState("");
const [primaryMuscle,setPrimaryMuscle]=useState("");
const [secondaryMuscles,setSecondaryMuscles]=useState([]);
const [currentSecondary,setCurrentSecondary]=useState("");

const handleSubmit= async ()=>{
 if(primaryMuscle && exerciseName.trim() && !(secondaryMuscles.includes(primaryMuscle) ) ){
let payload = {name:exerciseName,primaryMuscle:primaryMuscle,listOfSecondaries:secondaryMuscles }
/*          dto_var=jsx_var                                        */
const addExercise_response = await onAddExercise(payload) // its like we are calling handleAddExercise (name,primaryMuscle,listOfSecondaries)
if (addExercise_response){
setExerciseName("");
setPrimaryMuscle("");
setSecondaryMuscles([]);}
    }}


const handleAddSecondary = ()=>{
    if(currentSecondary && !secondaryMuscles.includes(currentSecondary) &&(currentSecondary!==primaryMuscle)  ) {
        setSecondaryMuscles([...secondaryMuscles,currentSecondary]);
        setCurrentSecondary("");
        }
    }



return (
    <Stack spacing={2}>
<TextField label="name of the exercise"
    type="text"
    value={exerciseName}
    onChange= { (event)=> setExerciseName(event.target.value) } />


    <TextField select

     value={primaryMuscle} // what is shown in the dropdown menu , comes from primaryMuscle
     onChange= {  (event)=> setPrimaryMuscle(event.target.value) }    >
     <MenuItem  value=""> {"select muscle"} </MenuItem >
     {muscles.map( muscle=>(  // creates an option for every item in the array muscles
         <MenuItem  key={muscle} value={muscle} >
             {muscle}
        </MenuItem > ))}
    </TextField>

    <TextField   select  value={currentSecondary}  //inside the select we only draw , no logic
    onChange = { (event)=> setCurrentSecondary(event.target.value) } >
    <MenuItem  value=""> {"select secondary muscles"} </MenuItem >
   {muscles.map( muscle=>(                                                  // creates an option for every item in the array muscles
            <MenuItem  key={muscle} value={muscle}> {muscle}  </MenuItem >  // the .map() draws the 17 muscles
         ))}   {/* inside the map we only draw, no logic  */}

      </TextField>

    <Button  variant="contained" onClick={handleAddSecondary}>
        add a secondary muscle
        </Button>
       <List>
           {secondaryMuscles.map(secM=>   (<ListItem key={secM}>
              <ListItemText  primary={secM}/>   </ListItem>))}
        </List>


    <Button  variant="contained" onClick={handleSubmit}>
        add an exercise
     </Button>
        </Stack>)

     }

 export default ExerciseFormComp;
