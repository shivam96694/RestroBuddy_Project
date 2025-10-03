import  Tab from "@mui/material/Tab";
import  Tabs from "@mui/material/Tabs";
import { useState,useEffect } from "react";


export default function OrderOnline({data,setCategoryId,categoryId,setRefresh,refresh}){
 
    console.log('Received data in OrderOnline:',data)
   
 const [value, setValue] =useState(1);
  
    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const handleCategoryChange=(categoryid)=>{

setCategoryId(categoryid)
    }

    const tabBar=()=>{
        return( 
<div style={{display:'flex',marginTop:10,marginLeft:'auto'}}>

    <Tabs
  value={value}
  onChange={handleChange}
   orientation="vertical"
   aria-label="Vertical tabs example"
  TabIndicatorProps={{
    style:{background:'red' }
     
  }}
       sx={{ borderRight: 1, borderColor: 'divider' }}  >
{data.map((item)=>
  <Tab onClick={()=>handleCategoryChange(item.categoryid)} key={item.categoryid}  value={item.categoryid} label={`${item.categoryname}(${item.count_category})`}  style={{color:value=== item.categoryid ? 'rgb(239, 79, 95)':'#696969', textTransform: 'none',fontSize:'1.1rem',marginRight:30,fontWeight:500,alignItems:'flex-start'}} >

    </Tab>


 )}
</Tabs>
    </div>
   
    )
    }

   

    return(<div style={{display:'flex',width:'100%'}}>
<div style={{width:'100%',display:'flex'}}>
{tabBar()}
</div>



    </div>

    )
}