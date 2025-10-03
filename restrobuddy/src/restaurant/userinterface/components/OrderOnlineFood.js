import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { TextField } from '@mui/material';
import search from '../../../assets/search.png'
import InputAdornment from '@mui/material/InputAdornment';
import compass from '../../../assets/compass.png'
import timer from '../../../assets/timer.png'
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import FoodComponent from './FoodComponent';

export default function OrderOnlineFood({data,setRefresh,refresh,item,setCartOpen,cartOpen}){
  

    var theme=useTheme()
        const matches = useMediaQuery(theme.breakpoints.down('sm'));
            const matches2 = useMediaQuery(theme.breakpoints.down('md'));



const showList=()=>{
  return data.map((item)=>{
   

return(
   
  <FoodComponent item={item} setRefresh={setRefresh} refresh={refresh} setCartOpen={setCartOpen} cartOpen={cartOpen} />




)
  
  })
}  
    return(<div >
        <div>
          <div style={{display:matches?'':'flex',fontWeight:500,fontSize:24}}>
          Order Online 
               <div style={{marginLeft:matches2?0:matches?0:360,marginBottom:matches2?30:matches?30:0}}>
            <TextField
              type="search"
              placeholder="Search within menu"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <img src={search} alt="search" style={{ width: 20, height: 20 }} />
                  </InputAdornment>
                ),
               
              }}
              
              style={{ width: matches?'95%':'130%',height:30 }} 
            />
          </div>
           </div>
    <div style={{display:'flex',alignItems:'center',color:'grey'}}>
  <img src={compass} style={{width:matches?10:15,height:matches?10:15,marginRight:matches?4:5}} />   Live track your order | <img src={timer} style={{width:matches?10:15,height:matches?10:15,marginRight:matches?2:5}} /> 23 min  
    </div>
    <div style={{marginLeft:5,fontSize:'18px',fontWeight:600,marginTop:15}}>
      Wednesday Params Epic Deals (upto 52% Off)
    </div>
</div>
{showList()}
        
    </div>)
}