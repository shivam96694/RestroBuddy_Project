import  Tab from "@mui/material/Tab";
import  Tabs from "@mui/material/Tabs";
import { useState } from "react";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { serverURL } from "../../../../services/FetchNodeServices";
import RestaurantHeaderComponent from "../RestaurantHeaderComponent";
import RestaurantList from "./RestaurantList";
import DeliveryList from "../DeliveryList";
import { useParams } from "react-router-dom";
export default function DiningAndDelivery(){
  
    var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));

  var params=useParams()
  console.log('paraaaammmms:',params)

    const [value, setValue] =useState(params?.tabvalue==undefined?0:parseInt(params?.tabvalue));
    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const iconStyle=(icon,bk)=>{
        return<div style={{background:`${bk}`,width:60,height:60,display:'flex',justifyContent:'center',alignItems:'center',borderRadius:30}}> 
            <img src={`${serverURL}/images/${icon}`} style={{width:30,height:30}} />
        </div>
    }

const tabBar=()=>{
return(
<div style={{width:matches?'100%':'100%',display:'flex',justifyContent:'center',marginTop:10}}>
<div style={{width:matches?'90%':'76%'}}>

<Tabs
  value={value}
  onChange={handleChange}
  TabIndicatorProps={{
    style:{background:'red'}
  }}
  
>
  <Tab icon={iconStyle(value==0?'do.avif':'do1.avif',value==0?'rgb(229,243,243)':'rgb(248,248,248)')}  iconPosition={matches ? "top" : "start"} label="Dining Out" style={{color:value==0?'rgb(239, 79, 95)':'black',textTransform:'none',fontSize:'1.2rem'}} />
  <Tab icon={iconStyle(value==1?'de1.webp':'de.webp',value==1?'rgb(252,238,192)':'rgb(248,248,248)')}    iconPosition={matches ? "top" : "start"} label="Delivery" style={{color:value==1?'red':'black',textTransform:'none',fontSize:'1.2rem'}}  />
  <Tab icon={iconStyle(value==2?'ni1.webp':'ni.webp',value==2?'rgb(237,244,255)':'rgb(248,248,248)')}    iconPosition={matches ? "top" : "start"} label="Nightlife" style={{color:value==2?'red':'black',textTransform:'none',fontSize:'1.2rem'}}  />
</Tabs>


</div>
</div>)
}


return(<div>
   
  <div style={{width:"100%", height: '30px', padding:matches?'5px 5px 5px 5px': '10px',marginRight:30,marginBottom:70}}>
      <RestaurantHeaderComponent  />
  </div>
  

    <div >
{tabBar()}
</div>

<div style={{marginTop:15}}>
   {value==0?<RestaurantList city={params} />:value==1?<DeliveryList city={params} text={params?.text==undefined?'':params?.text} />:<></>} 
    

</div>



</div>)
}