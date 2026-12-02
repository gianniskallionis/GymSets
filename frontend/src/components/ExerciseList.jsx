import List from "@mui/material/List";

import ListItemText from "@mui/material/ListItemText";
import Button from "@mui/material/Button";
import ListItem from "@mui/material/ListItem";
/*                                                                             variable        : value
   if you pass any word without {} as an argument in  ExercisesComp you get : exercisesListProp:[exercisesList]
  so to isolate the exercisesList you want , you use {} and get only what you need                                                   */
function ExercisesComp(  {exercisesListProp, handleDeleteWithMsg        }   ){
 return (
     <List>
     {exercisesListProp.map(ex=> <ListItem key={ex.id}
         secondaryAction={<Button onClick={() => handleDeleteWithMsg(ex.id)}>delete exercise</Button>} >
          <ListItemText primary={ex.name}  />   </ListItem>  )}
            </List>



            )
    }

    export default ExercisesComp;