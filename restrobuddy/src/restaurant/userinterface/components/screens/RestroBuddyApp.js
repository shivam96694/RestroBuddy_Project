
import { Button,Grid2, TextField } from "@mui/material"
import { useState } from "react";
import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import playstore from "../../../../assets/playstore.webp"
import applestore from "../../../../assets/appstore.webp"
import phone from "../../../../assets/app image.avif"
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function RestroBuddyApp({data}){
    const [status, setStatus] = useState('email')
    var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));

    const handleStatusChange = (event) => {
        setStatus(event.target.value)
      }


    const showList=()=>
        { 

return(<Grid2 width='100%' height='100%'  container justifyContent="center" alignItems='center'  display='flex'   sx={{ background: "#fffbf7", minHeight: "80vh", p: 2,marginBottom:5 }} >


<Grid2 width={matches?'60%':'none'} item xs={12} md={6}  display="flex" justifyContent="center" >
    <img src={phone} alt="Phone" style={{width: "100%", maxWidth: 400}} />
</Grid2>


<Grid2    item xs={12} md={6} display="flex" flexDirection="column" alignItems="flex-start" sx={{ p: 2,marginBottom:5 }}  >

<Grid2 style={{ fontSize: 32, fontWeight: 500, marginBottom: 10 }}>
          Get the RestroBuddy app
        </Grid2>
        <Grid2 style={{ marginBottom: 15 }}>
          We will send you a link, open it on your phone to download the app
        </Grid2>



<RadioGroup row defaultValue="email" onChange={handleStatusChange}>
          <FormControlLabel value="email" control={<Radio />} label="Email" />
          <FormControlLabel value="phone" control={<Radio />} label="Phone" sx={{ ml: 2 }} />
        </RadioGroup>


<Grid2 container alignItems="center" spacing={1} sx={{ mt: 2, width: "100%" }}>
          <Grid2 item xs={8}>
            {status === "email" ? (
              <TextField fullWidth variant="outlined"  label="Email" sx={{width:265, background: "#fff" }} />
            ) : (
              <div style={{ display: "flex", alignItems: "center", border: "0.5px solid #dcdcdc", padding: 10, borderRadius: 5, background: "#fff" }}>
                <select style={{ border: "none", fontSize: 15, outline: "none", background: "transparent" }}>
                  <option>+91</option>
                  <option>+44</option>
                  <option>+43</option>
                  <option>+46</option>
                </select>
                <div style={{ width: 0.1, height: 34, border: "0.5px solid #dcdcdc", margin: "0 10px" }}></div>
                <input type="text" style={{ flex: 1, border: "none", outline: "none", fontSize: 14, color: "grey" }} />
              </div>
            )}
          </Grid2>
          <Grid2 item xs={4}>
            <Button variant="contained" sx={{ backgroundColor: "red", color: "#fff", height:55, width: matches?"182%":'100%' }}>
              Share App Link
            </Button>
          </Grid2>
        </Grid2>




<p style={{ marginTop: 20, color: "grey" }}>Download app from</p>
        <Grid2 container spacing={1} sx={{ mt: 1 }} >
          <Grid2 item>
            <img src={playstore} style={{ width: 120 }} alt="Play Store"  />
          </Grid2>
          <Grid2 item>
            <img src={applestore} style={{ width: 120 }} alt="App Store" />
          </Grid2>
        </Grid2>



    </Grid2>
</Grid2>)
           
        }

        return(<div style={{width:'100%',justifyContent:'center',display:"flex",flexDirection:'column',alignItems:'center'}}>
               <div style={{display:"flex",flexWrap:'wrap',width:"100%"}}>
            {showList()}
            </div>
        </div>)
}


