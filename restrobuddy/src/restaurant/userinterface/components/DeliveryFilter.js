import { Button } from "@mui/material"
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
export default function DeliveryFilter({data}){
     var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));

const deliveryList=()=>{
  return data.map((item)=>{
    return (<div style={{display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',padding:matches?5:8}}>
 <Button variant='outlined' style={{textTransform:'none',color:'grey',borderColor:'grey',whiteSpace:'nowrap',borderRadius:7,fontSize:13,paddingLeft:matches?3:8}}>

<div style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
    {item.logo ? <img src={item.logo} style={{objectFit:'contain',width:14,height:14,marginRight:5}}/>:""} {item.name}
</div>
 </Button>

    </div>

    )


  })
}

return(<div style={{width:'100%',justifyContent:'center',display:"flex",flexDirection:'column',alignItems:'center'}}>
    <div style={{display:"flex",flexWrap:'wrap',width:"79%"}}>
        {deliveryList()}
    </div>
        </div>)
}