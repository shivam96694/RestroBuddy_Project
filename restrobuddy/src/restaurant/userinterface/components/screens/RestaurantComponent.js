import { Paper } from "@mui/material"
import { useState } from "react"
import { useNavigate } from "react-router-dom";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { serverURL } from "../../../../services/FetchNodeServices";
export default function RestaurantComponent ({data}){
    const [getScale,setScale]=useState(null)
    var navigate=useNavigate()
    var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));


    const handleMouseOver=(index)=> {
        setScale(index)
      }
    
      const handleMouseLeave=()=>{
        setScale(null)
      }

    const showList=()=>{
    return data.map((item,index)=>{
  return(<Paper onClick={()=>navigate(`/order/${item?.restaurantid}/${item?.restaurantname}`)}    key={index} elevation={getScale === index ? 20 : 10}    onMouseOver={() => handleMouseOver(index)}   onMouseLeave={handleMouseLeave}   style={{ transition: 'transform 0.3s, box-shadow 0.3s',  transform: getScale === index ? 'scale(1.05)' : 'scale(1)',boxShadow:'0 4px 8px rgba(0, 0, 0, 0.2)',width:345,height:"auto",padding:5,margin:15,display:'flex',flexDirection:'column',justifyContent:'center',cursor:'pointer',alignItems:'center',borderRadius:10}}>

<div style={{marginLeft:4,width:matches?320: 330, marginBottom: 3,marginTop:3 }}>
<img src={`${serverURL}/images/${item?.pictures?.split(',')[0]}`} style={{objectFit:'cover',width:"100%",height:250,borderRadius:15}}/>
</div>

<div
            style={{display: "flex",justifyContent: "center",alignItems: "center",padding: 5,width: "95%"  }}    >

<div style={{ flex:1}}>

    <div style={{fontSize:14,color:'#000',fontWeight:'bold',marginBottom:5}}>
        {item.restaurantname}
        </div>

        <div style={{fontSize:14,color:'gray',marginBottom:5}}>
        {item.foodcategory}
        </div>

        <div style={{fontSize:14,color:'gray',marginBottom:5}}>
        {item.address},{item.cityname}
    </div>

     <div style={{fontSize:14,color:'red',marginBottom:5}}>
       Opens at {item.timeclose}
    </div>

       </div>


       <div style={{ textAlign: "right"}}>
   
   <div style={{display:'flex',justifyContent:'center',alignItems:'center',fontSize:14,color:'#fff',marginBottom:5,backgroundColor:'#27ae60',width:'45%',marginLeft:55,borderRadius:5,fontWeight:500}}>
       {'4.5 ★' }
       </div>

       <div style={{fontSize:14,color:'gray',marginBottom:5}}>
           {item.price}
           </div>

       <div style={{fontSize:12,color:'#000',marginBottom:5}}>
       {'2 km'}
   </div>

   </div>
</div>

  </Paper>)
    })
   }
   
   
   
   return(
   <div style={{width:'100%',justifyContent:'center',display:"flex",flexDirection:'column',alignItems:'center'}}>
    <div style={{display:"flex",flexWrap:'wrap',width:"100%"}}>
        {showList()}
    </div>
        </div>)
}