import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { Paper,Grid2 } from "@mui/material"
export default function RestaurantCategory({data})
{var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));

    const showList=()=>{
        return data.map((item)=>{
    return(<div>
  

<div style={{display:'flex',justifyContent:'center',alignItems:'center', padding:matches? '5px':'25px',cursor:'pointer' }}>
  
  <div style={{width:matches?35:60,height:matches?35:60,borderRadius:'50%',backgroundColor:'#f8f8f8',display:'flex',justifyContent:'center',alignItems:'center',overflow:'hidden'}}>
    <img src={item.logo} style={{objectFit:'contain',width:'50%',height:'50%'}}/>
    </div>

    <div style={{fontSize:matches?15:20,fontWeight:matches?600:500,alignSelf:'center',padding:5}}>
    {item.categoryname}
    </div>
   
</div>

  </div>
    

    )

    })
}

return(
    <div style={{width:'100%',justifyContent:'center',display:'flex',flexDirection:'column',alignItems:'center'}}>
<div style={{display:"flex",flexWrap:'wrap',width:"80%"}}>

{showList()}
   </div>
    </div>
)


}