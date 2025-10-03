import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { Button } from '@mui/material';
export default function OnlineInfo({data}){
    var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('md'));

    const infoList=()=>{
        return data.map((item)=>{
          return(<div style={{display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',padding:matches?2:8}}>
  
  
     
      <Button variant='outlined'  fullWidth style={{textTransform:'none',display:'flex',justifyContent:'center',fontSize:14,alignItems:'center',color:'grey',borderColor:'grey',whiteSpace:'nowrap',borderRadius:7,padding:8,height:'85%',width:'100%'}}>
  
  
  
  <div style={{display:'flex',justifyContent:'center',alignItems:'center',color:'#000'}}>
   <img src={item.logo} style={{objectFit:'contain',width:14,height:14,marginRight:matches?4:5}}/>     {item.orderinfname}
  </div>
  
      </Button>
  
  
  
  
  
  
  
          </div>)
        })
  
  }
   
   
   
  return(<div style={{width:matches?'100%':'100%',justifyContent:'center',display:"flex",flexDirection:'column',alignItems:'center'}}>
    <div style={{display:"flex",flexWrap:'wrap',width:matches?'90%':"71.2%"}}>
        {infoList()}
    </div>
        </div>)
}