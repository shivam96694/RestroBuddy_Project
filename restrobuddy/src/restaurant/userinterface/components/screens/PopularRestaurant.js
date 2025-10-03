import { Paper } from "@mui/material"
import ChevronRightOutlinedIcon from '@mui/icons-material/ChevronRightOutlined';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
export default function PopularRestaurant({data,title})
{  var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));

    const showList=()=>{
        return data.map((item)=>{
return(<Paper style={{width:320,height:'auto',padding:15,margin:10,display:'flex',justifyContent:'center'}}>
<div>

<div style={{fontSize:18}}>
    {item.restaurantname}
    </div>

<div style={{fontSize:14,color:'gray',marginTop:5}}>
    {item.address}
    </div>
    
</div>

<div style={{fontSize:16,fontWeight:100,alignSelf:'center',marginLeft:'auto'}}>
<ChevronRightOutlinedIcon />
</div>
</Paper>)

        })
    }
    return(
        <div style={{width:'100%',justifyContent:'center',display:'flex',flexDirection:'column',alignItems:'center'}}>
    <div style={{marginLeft:10,marginTop:10,marginBottom:10,fontSize:matches?16:28,fontWeight:matches?700:550,width:matches?'94%':"72%"}}>
        {title}
        </div>

    <div style={{display:"flex",flexWrap:'wrap',width:"95%",justifyContent:'center'}}>
{showList()}
    </div>
    </div>)
}