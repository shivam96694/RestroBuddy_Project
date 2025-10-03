import { useStyles } from "./RestaurantLoginAdminCss"
import { Card,Grid2,FormControl,FormControlLabel,Divider,FormLabel,Button,TextField} from "@mui/material";
import restrologo from '../../../assets/image11.png'
import { postData,getData } from "../../../services/FetchNodeServices";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
export default function RestaurantLoginAdmin (){
    const classes=useStyles()
    var navigate=useNavigate()
    const [id,setId]=useState()
    const [password,setPassword]=useState()
    const handleSubmit=async()=>{
      var body={id,password}
     var res=await postData('admin/chk_restaurant_login',body)
     if(res.status)
     {
        localStorage.setItem("ADMIN",JSON.stringify (res.data))
            navigate("/restaurantdashboard")
 }
     else
     {
 Swal.fire({
            
            icon: "error",
            title: res.message,
            showConfirmButton: false,
            timer: 3000,
            toast:true
          });
     }


    }
 return(<div className={classes.class1}>
<Card sx={{maxWidth:345 ,padding:3}}>
   <Grid2 container spacing={2}>

   <Grid2 size={12}>
    <img src={restrologo} style={{width:40}} />
  <Grid2>
    <b>Restro buddy</b>
    </Grid2>
</Grid2>

<Grid2 size={12}>
<div style={{fontSize:34}}>
    Sign in
</div>
</Grid2>

<Grid2 size={12}>
<FormControl fullWidth>
              <FormLabel >Email</FormLabel>
              <TextField
              placeholder="your@email.com"
                autoFocus
                onChange={(e)=>setId(e.target.value)}
                variant="outlined"
              />
            </FormControl>
</Grid2>

  

   <Grid2 size={12}>
<FormControl fullWidth>
              <FormLabel >Password</FormLabel>
              <TextField
              placeholder="Password"
                autoFocus
                onChange={(e)=>setPassword(e.target.value)}

                variant="outlined"
                type="password"
              />
            </FormControl>
</Grid2>

<Grid2 size={12}>
    <Button onClick={handleSubmit} fullWidth style={{color:'#fff',background:'#000' }} variant="contained">

Sign In
    </Button>

</Grid2>



   </Grid2>


</Card>

 </div>

 )

}