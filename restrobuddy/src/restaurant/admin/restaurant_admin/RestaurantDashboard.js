import { useStyles } from "./RestaurantDashboardCss"
import { Card,Grid2,FormControl,FormControlLabel,Divider,FormLabel,Button,TextField} from "@mui/material";
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import restrologo from '../../../assets/image11.png'
import res from '../../../assets/restaurant.png'
import picture from '../../../assets/picture.png'

import cat from '../../../assets/category.png'
import sub from '../../../assets/sub.png'
import time from '../../../assets/time.png';
import food from '../../../assets/food.png';
import logout from '../../../assets/logout.png'
import dashboard from '../../../assets/dashboard.png'
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import { Route,Routes } from "react-router-dom";
import RestaurantInterface from "../restaurant/RestaurantInterface";
import CategoryInterface from "../category/CategoryInterface";
import SubCategoryInterface from "../subcategory/SubCategoryInterface";
import DisplayAllRestaurant from "../restaurant/DisplayAllRestaurant";
import DisplayAllCategory from "../category/DisplayAllCategory";
import DisplayAllSubCategory from "../subcategory/DisplayAllSubCategory";
import FoodInterface from "../food/FoodInterface";
import DisplayAllFood from "../food/DisplayAllFood";
import TimeInterface from "../time/TimeInterface";
import InsertPicture from "../pictures/InsertPicture";

import DisplayAllTime from "../time/DisplayAllTime"
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { serverURL } from "../../../services/FetchNodeServices";
export default function RestaurantDashboard()
{//const location=useLocation()
  //const admin=location.state
 // console.log("Admin:",admin)
 const admin=JSON.parse(localStorage.getItem("ADMIN"))
  const navigate=useNavigate();
const classes=useStyles();
 return( <div className={classes.class1}>
     <div className={classes.class2}>
     <Box sx={{ flexGrow: 1,marginBottom:3 }}>
      <AppBar position="static" style={{background:'#fff'}}>
        <Toolbar>
         
          <div  style={{ flexGrow: 1 }}>
           <img src={restrologo} style={{width:40}} />
          
          </div>
<div style={{display:"flex",flexDirection:'column',alignItems:'center',justifyContent:'center',width:"10%"}}>
  <img src={`${serverURL}/images/${admin?.picture}`} style={{borderRadius:10,maxWidth:'30%',objectFit:'contain'}} />
<div style={{fontSize:12,color:'#000'}}> {admin?.adminname}</div>
</div>
        </Toolbar>
      </AppBar>
    </Box>
<Grid2 container spacing={2}>

<Grid2 size={2} >
<List>
         <ListItem>
         
          <ListItemIcon>
          <img src={dashboard} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
           DashBoard
         </ListItemText>  
         </ListItem>
         <Divider/> 

         
         <ListItem>
         <ListItemButton onClick={()=>navigate("/restaurantdashboard/displayallcategory")} >
          <ListItemIcon>
          <img src={cat} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
            Category
         </ListItemText> 
         </ListItemButton> 
         </ListItem>
         
         <ListItem>
         <ListItemButton onClick={()=>navigate("/restaurantdashboard/displayallsubcategory")} >
          <ListItemIcon>
          <img src={sub} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
            SubCategory
         </ListItemText> 
         </ListItemButton> 
         </ListItem>

         <ListItem>
         <ListItemButton  onClick={()=>navigate("/restaurantdashboard/displayallfood")}>
          <ListItemIcon>
          <img src={food} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
            Food
         </ListItemText> 
         </ListItemButton> 
         </ListItem>
         
         <ListItem>
         <ListItemButton  onClick={()=>navigate("/restaurantdashboard/displayalltime")}>
          <ListItemIcon>
          <img src={time} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
             Time
         </ListItemText> 
         </ListItemButton> 
         </ListItem>

 <ListItem>
         <ListItemButton  onClick={()=>navigate("/restaurantdashboard/insertpicture")}>
          <ListItemIcon>
          <img src={picture} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
            Add Images
         </ListItemText> 
         </ListItemButton> 
         </ListItem>

         <Divider/>
         <ListItem>
         <ListItemButton onClick={()=>navigate("/restaurantloginadmin")}>
          <ListItemIcon>
          <img src={logout} style={{width:30}}/>
          </ListItemIcon>  
          <ListItemText>
           Logout
         </ListItemText> 
         </ListItemButton> 
         </ListItem>
         
         
         


        </List>


</Grid2>

<Grid2 size={10} >
<Routes>
  <Route>
          <Route element={<CategoryInterface />} path="/categoryinterface" />
          <Route element={<SubCategoryInterface />} path="/subcategoryinterface" />
          <Route element={<FoodInterface />} path="/foodinterface" />
          <Route element={<DisplayAllRestaurant />} path="/displayallrestaurant" />
          <Route element={<DisplayAllCategory />} path="/displayallcategory" />
          <Route element={<DisplayAllSubCategory />} path="/displayallsubcategory" />
          <Route element={<DisplayAllFood />} path="/displayallfood" />
          <Route element={<TimeInterface />} path="/timeinterface" />
          <Route element={<DisplayAllTime />} path="/displayalltime" />
            <Route element={<InsertPicture />} path="/insertpicture" />

  </Route>
</Routes>
</Grid2>


</Grid2>
</div>

 </div>)
}
