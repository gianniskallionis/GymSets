import {Link} from "react-router";
import {useState } from "react";



function WorkoutsPage({workoutsList,handleCreateWorkout ,date ,setDate,loading}){

const [name,setName]=useState("");


const[msg,setMsg]=useState("");
const handleCreateWithMsg= async() =>{
const result= await handleCreateWorkout(name);
if (result===true){ setMsg("");    }
else if (result===400){setMsg("name of the workout can not be over 30 characters");}  };




return (<div>
     {msg && <p>{msg}</p> }
     <input
                             type="text" // the types are: text,email,password,number,tel,search,url
                             value={name}
                             onChange={  (event)=> setName(event.target.value)   }
                             placeholder="workout name"
                             />
            <button onClick={()=> handleCreateWithMsg(name)}>
                                            Start a workout
                                        </button>

<input  type ="date" value={date} placeholder="date" onChange ={ (event)=>setDate(event.target.value) }  />
{loading ? <p> loading </p> :
              <ul>
                {/* we use ()=> so onClick doesnt automatically start without the ()=> the functs starts automatically*/}
                  { workoutsList.map(  wk=>   <li key={wk.id}    >
                      <Link to ={`/workouts/${wk.id}`}>
                       {wk.name}   {wk.id} {wk.year}-{wk.month}-{wk.day} </Link>

                      </li>    )}
              </ul>     }

   </div> )




    }
    export default WorkoutsPage;