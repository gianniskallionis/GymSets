import MenuItem from '@mui/material/MenuItem';
import {useState } from "react";
import TextField from "@mui/material/TextField"
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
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



    /* shows the sets of the workout. Each set can be edited (kg and reps) or deleted */
      function SetsListComp({ setsList, exercisesList, onDeleteSet, onUpdateSet }) {
          const [editingId, setEditingId] = useState(null); // the id of the set that is being edited, null if none
          const [editKg, setEditKg] = useState("");
          const [editReps, setEditReps] = useState("");
          const [msg, setMsg] = useState("");

          const exerciseName = (exerciseId) => {
              const found = exercisesList.find((e) => String(e.id) === String(exerciseId));
              return found ? found.name : "Exercise " + exerciseId;
          };

          const startEdit = (set) => {
              setEditingId(set.setId);
              setEditKg(String(set.kg));
              setEditReps(String(set.reps));
              setMsg("");
          };

          const cancelEdit = () => {
              setEditingId(null);
              setMsg("");
          };

          const saveEdit = async (set) => {
              const kgNumber = Number(editKg);
              const repsNumber = Number(editReps);
              if (editKg === "" || editReps === "" || isNaN(kgNumber) || kgNumber < 0 || !Number.isInteger(repsNumber) || repsNumber < 0) {
                  setMsg("kg must be 0 or more, and reps must be a whole number, 0 or more");
                  return;
              }
              const result = await onUpdateSet(set.setId, { kg: kgNumber, reps: repsNumber });
              if (result === true) {
                  setEditingId(null);
                  setMsg("");
              } else {
                  setMsg("The set could not be saved");
              }
          };

          if (setsList.length === 0) {
              return <Typography>No sets yet</Typography>;
          }

          return (
              <List>
                  {setsList.map((set) => (
                      <ListItem key={set.setId} disableGutters>
                          {editingId === set.setId ? (
                              <Stack spacing={1} sx={{ width: "100%" }}>
                                  {msg && <Alert severity="error">{msg}</Alert>}
                                  <Typography>{exerciseName(set.exerciseId)}</Typography>
                                  <Stack direction="row" spacing={1}>
                                      <TextField label="kg" type="number" value={editKg} onChange={(event) => setEditKg(event.target.value)} />
                                      <TextField label="reps" type="number" value={editReps} onChange={(event) => setEditReps(event.target.value)} />
                                  </Stack>
                                  <Stack direction="row" spacing={1}>
                                      <Button variant="contained" onClick={() => saveEdit(set)}>Save</Button>
                                      <Button onClick={cancelEdit}>Cancel</Button>
                                  </Stack>
                              </Stack>
                          ) : (
                              <Stack direction="row" spacing={1} sx={{ width: "100%", alignItems: "center" }}>
                                  <ListItemText primary={exerciseName(set.exerciseId)} secondary={`kg:${set.kg} reps:${set.reps}`} />
                                  <Button onClick={() => startEdit(set)}>Edit</Button>
                                  <Button color="error" onClick={() => onDeleteSet(set)}>Delete</Button>
                              </Stack>
                          )}
                      </ListItem>
                  ))}
              </List>
          );
      }






          export {AddSetComp,SetsListComp};