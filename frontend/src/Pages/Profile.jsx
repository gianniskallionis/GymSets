import { useState } from 'react';

import {
  Container,
  Stack,
  Button,
  List,
  ListItem,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Typography
} from '@mui/material';

function ProfilePage({ handleGetWeeklyVolume,handleLogOut,handleDeleteAccount, username                      }){

const [weeklyVolume,setWeeklyVolume]=useState(null);

const onGetWeeklyVolume= async()=>{
    const result= await handleGetWeeklyVolume();
    if(result!==null){setWeeklyVolume(result);}
    }
const [openDeleteWindow,setOpenDeleteWindow]=useState(false);





return(
<Container maxWidth="sm" sx={{ py: 3 }}>
     <Stack spacing={2} useFlexGap sx={{ minHeight: "calc(100vh - 120px)" }} >

         <Typography sx={{textAlign:'center'}}  > user: {username}                </Typography>

  <Button variant="contained" onClick={()=>onGetWeeklyVolume()}>
      Get weekly  volume
      </Button>

<Button variant="contained" color="inherit"  onClick={handleLogOut}  >
    Log out
     </Button>

    { weeklyVolume!==null &&(
Object.keys(weeklyVolume).length === 0
 ? ( <Typography>No sets done this week!</Typography>)
        : ( <List>
                        {Object.entries(weeklyVolume).map( ([k, v]) =>(
                        <ListItem key={k}>
                            <ListItemText primary={ `${k}: ${v.toFixed(2)}` } />
                          </ListItem>) )}
                    </List>
                    )
        )}

<Button color="error"   sx={{ mt: "auto" }} onClick={() => setOpenDeleteWindow(true)}>Delete account</Button>
            <Dialog open={openDeleteWindow} onClose={() => setOpenDeleteWindow(false)}>
                              <DialogTitle>DELETE ACCOUNT</DialogTitle>
                              <DialogContent>
                                  <DialogContentText>Deleting your account will permanently delete all your exercises, workouts and sets </DialogContentText>
                              </DialogContent>
                              <DialogActions>
                                  <Button onClick={() => setOpenDeleteWindow(false)}>Cancel</Button>
                                  <Button color="error" onClick={handleDeleteAccount}>Confirm</Button>
                              </DialogActions>
                          </Dialog>

                          </Stack>
                   </Container>

    ) }
export default ProfilePage;