/*import food from '../../../../assets/food2.jpg'
import SearchBarComponent from '../../SearchBarComponent'
import Header from './Header'

export default function ImageHeaderComponent()
{
    return(<div style={{width:'100%'}}>
<img src={food} style={{objectFit:'cover',width:'100%',height:'50%'}}/>

<div style={{position:'absolute',left:0,top:0,width:'100%'}}>
<Header />
</div>

<div style={{color:'#fff',position:'absolute',left:'43%',top:'13%',width:'100%',fontSize:40,fontWeight:"bolder"}}>
   RestroBuddy 
</div>

<div style={{position:'absolute',left:'28.5%',top:'23%',color:'#fff',fontSize:34,fontWeight:500}}>
   Discover the best food & drinks in Indore
   </div>

<div style={{position:'absolute',left:'24%',top:'34%',width:'100%'}}>
    <SearchBarComponent />
</div>
    </div>

    )
}*/

import food from '../../../../assets/food2.jpg'
import logo_r from '../../../../assets/logo_r.png'
import Header from './Header'
import SearchBarComponent from '../../SearchBarComponent'
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function ImageHeaderComponent({city})
{    var theme=useTheme()
    const matches =useMediaQuery(theme.breakpoints.down('md'))

    return(<div style={{width:'100%',position:'relative'}}>
       
        <img src={food}  style={{objectFit:'cover',width:'100%',height:'50%'}}/>
      

        <div style={{position:'absolute',left:0,top:0,width:'100%'}}>
            <Header/>
        </div>
        <div style={{position:'absolute',left:'40%',top:matches?'10%':'7%',width:'25%'}}>
        <img src={logo_r} style={{objectFit:'contain',width:'100%'}}/>
        </div>
        <div style={{position:'absolute',left:'26%',top:matches?'27%':'25%',color:'#fff',fontSize:'2.5vw',fontWeight:700}}>
        Discover the best food & drinks in Gwalior
        </div>
        
        <div style={{position:'absolute',left:'24%',top:'35%',width:'55%'}}>
         <SearchBarComponent city={city}/>   

        </div>
    </div>)
}