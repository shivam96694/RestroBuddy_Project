import { Button, TextField } from "@mui/material";
import {  useState } from "react";

export default function Sample(){
const [message,setMessage]=useState('')
//const [message1,setMessage1]=useState('')
const handleprint =()=>{
    setMessage(message)
}

    return(<div style={{margin:20,width:'50%',display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column'}}>
        <TextField fullWidth type='text'  onChange={(e)=>setMessage(e.target.value)}  label='Fullname' style={{marginBottom:20}} />
        <Button variant='contained' fullWidth onClick={handleprint} >
            submit
        </Button>
       <div>
        hello {message}
       </div>
    </div>)
}