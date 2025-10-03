import { Button } from "@mui/material"
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
export default function RestaurantFilter ({data})
{  var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));

    
    const showList=()=>{
      return data.map((item)=>{
        return(<div style={{flexShrink: 0,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',padding:matches?3:8}}>


   
    <Button variant='outlined'    fullWidth={!matches} style={{ minWidth: matches ? 100 : 'auto',textTransform:'none',display:'flex',justifyContent:'center',fontSize:13.5,alignItems:'center',color:'grey',borderColor:'grey',whiteSpace:'nowrap',borderRadius:7,padding:matches?6:8}}>

   

<div style={{display:'flex',justifyContent:'center',alignItems:'center'}}>
{item.logo ? <img src={item.logo} style={{objectFit:'contain',width:13,height:13,marginRight:matches?4:5}}/> :"" }    {item.filtername}
</div>

    </Button>



        </div>)
      })

}
    return(<div style={{width:matches?'100%':'100%',justifyContent:'center',display:"flex",flexDirection:'column',alignItems:'center',      overflowX: matches ? 'auto' : 'visible'}}>
<div style={{ flexWrap: matches ? 'nowrap' : 'wrap',
        width: matches ? 'auto' : "76%",  flexWrap: matches ? 'nowrap' : 'wrap',
        padding: matches ? '0px 0px 0px 0px' : 0, 
        overflowX: matches ? 'auto' : 'hidden', 
      gap: matches ? 8 : 0 ,display:"flex"}}>
    {showList()}
</div>
    </div>)
}


