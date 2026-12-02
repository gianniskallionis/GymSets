import MenuItem from '@mui/material/MenuItem';
import {useState } from "react";
import TextField from "@mui/material/TextField"
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemButton from "@mui/material/ListItemButton";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

function AddSetComp( {onAddSet,token,exercisesList}){
  const [selectedExerciseId,setSelectedExerciseId]=useState("");
  const [kg,setKg]=useState("");
  const [reps,setReps]=useState("");

/* handlers submits skeleton: if (payload.content)  let payload= {content}
 response= await (app method)
 if (response)
  do smth

 */
   const handleSubmitAddSet= async ()=>{ // the method that calls the app add set method
        if(selectedExerciseId &&kg &&reps && token){
            let payload={ exerciseId:Number(selectedExerciseId),kg:Number(kg),reps:Number(reps) };
            /*                  dto_var=jsx_var                               */
            const response= await onAddSet(payload);
            if(response){
                  setKg("");
                    setReps("");} } }

 const exercise = exercisesList.find( ex=> String(ex.id)===String(selectedExerciseId) );


    return (<Stack spacing={2}>
{/*dropdown menu that shows the exercises that exist to add in the workout*/}
    <TextField select helperText={ exercise&&
        (<>
        Primary Muscle: {exercise.primaryMuscle}
        <br />
       Secondary Muscles:{exercise.listOfSecondaries.join(", ")}
        </>
        )}

    value={selectedExerciseId}
   onChange={ (event)=>    setSelectedExerciseId(event.target.value)  } >
   <MenuItem value=""> {"select exercise"} </MenuItem>
     {    exercisesList.map( ex=>(

            <MenuItem  key={ex.id} value={ex.id}> {ex.name}

                </MenuItem > )) }
       </TextField>


      <TextField label="kg" type="number" value={kg}  onChange ={ (event)=>setKg(event.target.value) } />
      <TextField label="reps" type="number" value={reps}  onChange= {(event)=>setReps(event.target.value)} />

    <Button variant="contained" onClick={handleSubmitAddSet}>
        add a set
        </Button>

        </Stack> )}



    function ShowSetsComp( {onDeleteSet,exercisesList,setsList}){



        return ( <Stack spacing={2}>
            {/* SHOWS THE LIST OF THE SETS OF AN EXERCISE  */}
                              <List>
                                  {   setsList.map (set =>  /* we find the exercise                            .we get its name         */
                                      <ListItem key={set.setId}>
                                          <ListItemText primary={exercisesList.find( (e)=> e.id=== set.exerciseId )  ?.name }
                                          secondary={`kg:${set.kg} reps:${set.reps}`} />
                                          <ListItemButton onClick={()=>onDeleteSet(set)}> Delete set </ListItemButton>     </ListItem>  )   } </List>
                                      {/*we use()=> so the function starts only when activated */}
                </Stack> )
            }






        export {AddSetComp,ShowSetsComp};