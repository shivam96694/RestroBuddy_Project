import gps from "../../../assets/gps.png"
import search from "../../../assets/search.png"
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
export default function RestaurantSearchBarComponent(){
    var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));

   
   return (<div style={{padding:matches?7:10,width:matches?'90%':'100%',height:30,borderRadius:5,border:'rgb(232,232,232)',display:'flex',alignItems:'center',boxShadow:'rgba(28,28,28,0.08) 0px 4px 10px'}}>

 

<div style={{marginRight:6}}>
<img src={gps} style={{objectFit:'contain',maxWidth:matches?20:30}} />
    </div>  

<div style={{marginRight:5}}>
<input type="text" style={{width:matches?75:150,height:30,fontSize:14,color:'grey',outline:'none',border:0}}/>
</div>

<div>
    <div style={{width:0.1,height:20,border:'0.5px solid #dcdcdc'}}></div>
</div>

<div>
<img src={search} style={{objectFit:'contain',maxWidth:matches?20:25,marginLeft:matches?5:10}} />
    </div>  

    <div >
<input type="text" placeholder={matches?"Search for rest....":"Search for restaurant, cuisine or a dish"} style={{marginLeft:15,width:matches?120:370,height:30,fontSize:14,color:'grey',outline:'none',border:0}}/>
</div>

  </div>

    )
}


