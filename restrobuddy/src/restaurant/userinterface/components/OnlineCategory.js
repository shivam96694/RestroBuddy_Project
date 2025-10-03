import callimage from '../../../assets/call.png'
import { Grid2 } from "@mui/material"
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function OnlineCategory({data}){
    var item=data
     var theme=useTheme()
        const matches = useMediaQuery(theme.breakpoints.down('sm'));
            const matches2 = useMediaQuery(theme.breakpoints.down('md'));

    const orderList=()=>{
      
return(<div style={{width:'100%',height:'auto',display:'flex',alignItems:'center',justifyContent:'center'}}>
<Grid2 width="100%" >

<Grid2  display='flex' justifyContent='center' alignItems='center' flexDirection='row' width='100%' >

<Grid2  sx={{mr:'auto',fontSize:matches?13:matches2?20:35,fontWeight:matches?440:550,width:'30%'}}>
    {item.restaurantname}
</Grid2>

<Grid2  sx={{color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',width:matches?120:230,fontSize:matches?12:16,flexDirection:'row',ml:matches?5:0}}>
   
    <Grid2 sx={{display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column',borderRadius:1.5,height:24,width:50,background:'green',fontWeight:700}}>
       4.3 ★
        </Grid2>

        <Grid2 sx={{display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column',ml:1}}>
        <Grid2 sx={{fontSize:13,color:'#000',mr:matches?4:6,fontWeight:700}}>
        {398}
        </Grid2>
        <Grid2 sx={{fontSize:11,color:'grey',textDecoration:'underline dotted'}}>
        Dining Ratings
        </Grid2>

    </Grid2>

    </Grid2>
    


    <Grid2   sx={{color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',width:matches?120:230,fontSize:matches?12:16,flexDirection:'row'}}>
   
   <Grid2 sx={{display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column',borderRadius:1.5,height:24,width:50,background:'green',fontWeight:700}}>
       4.2 ★
       </Grid2>

       <Grid2 sx={{display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column',ml:1}}>
       <Grid2 sx={{fontSize:13,color:'#000',mr:matches?4:7,fontWeight:700}}>
      2.3k
       </Grid2>
       <Grid2 sx={{fontSize:11,color:'grey',textDecoration:'underline dotted'}}>
       Delivery Ratings
       </Grid2>

   </Grid2>

   </Grid2>

</Grid2>

<Grid2  sx={{mt:0.5,fontSize:16,fontWeight:350}}>
    {item?.listcategory?.split(",").slice(0,3)+''}
</Grid2>

<Grid2  sx={{fontSize:16,fontWeight:350,color:'grey'}}>
    {item.address},{item.cityname}
</Grid2>

<Grid2  display='flex' justifyContent='left' alignItems='center' flexDirection='row' width='100%'  sx={{mt:1}}>

<Grid2 mr={matches?1:1.3} style={{padding:matches?2:10,width:matches?'45%':matches2?'40%':'24%',height:'1.9rem',borderRadius:50,border:'1px solid grey',display:'flex',alignItems:'center',justifyContent:'center'}}>
<div style={{color:'orange',fontSize:matches?9.5:14,width:'30%'}}>Open now</div><div style={{fontSize:matches?9:12,width:matches?'60%':'55%'}}>- {`${item.timeopen} – ${item.timeclose}`}</div><div style={{fontSize:matches?9:12}}> (Today)</div>
    </Grid2>

    <Grid2>
    <Grid2 style={{width:0.1,height:15,border:'0.5px solid #dcdcdc'}} />
    </Grid2>

    <Grid2 sx={{marginLeft:matches?0.5:1,mr:matches?0.5:1,color:'grey',fontSize:matches?7:'',fontWeight:matches?'bolder':''}}>
        ₹500 for two
    </Grid2>


<Grid2>
    <Grid2 style={{width:0.1,height:15,border:'0.5px solid #dcdcdc'}} />
    </Grid2>

 <img src={callimage} style={{width:matches?'3%':'1.5%',marginLeft:matches?5:10}}/>
    
    <Grid2 sx={{marginLeft:1,textDecoration:'underline',color:'grey',fontSize:matches?8:'',fontWeight:matches?550:''}}>
    +91{item.mobilenumber}
</Grid2>

    



    </Grid2>

</Grid2>
</div>)
        

    }




return(
    <div style={{width:'100%',justifyContent:'center',display:'flex',flexDirection:'column',alignItems:'center'}}>
    <div style={{display:"flex",flexWrap:'wrap',width:matches2?'90%': matches?'90%':"70%"}}>
    
    {orderList()}
       </div>
        </div>
)



}