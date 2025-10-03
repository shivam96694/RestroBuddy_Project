/*import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

export default function DeliveryTopBrands({data,title}){
    var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));

   
    const deliveryList=()=>{
        return data.map((item)=>{
            return (
    <div key={item.id}  style={{display:'flex',justifyContent:'center',alignItems:'center',width:'160px',height:'200px',cursor:'pointer',flexDirection:'column',textAlign:'center',paddingRight:10,paddingLeft:15,marginBottom:20,marginRight:20}}>
    
    <div style={{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center'}}>
    <img src={item.logo} style={{objectFit:'contain',width:'95%',height:'auto',borderRadius:'50%'}}/>
    </div>
    
    <div style={{fontSize:16,fontWeight:500}}>
        {item.name}
        </div>

        <div style={{fontSize:13,fontWeight:400,marginTop:7}}>
        {item.time}
        </div>
        
    
    </div>
    
            )
        })
    }
      
    return (
        <div style={{width:'100%',fontSize:30,fontWeight:500,color:'#1c1c1c'}}>
           <div style={{width:matches?'70%':'39%',display:'flex',justifyContent:'center',alignItems:'center',padding:3,marginTop:10,marginBottom:20}}>
           {title  }
           </div>
           
            
            <div style={{display:'flex',flexWrap:'wrap',justifyContent:'center',alignItems:'center',marginTop:5,marginRight:10}}>
            {deliveryList()}
            </div>
        </div>
    )
    

}
    */


import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useRef } from "react";
import { serverURL } from "../../../services/FetchNodeServices"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React from "react";
import Slider from "react-slick";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';

export default function DeliveryTopBrands({data}){
    var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('md'));
    const sliderRef=useRef()
    var settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 1,
        arrows:false,

      };
      const showBrandList=()=>{
        return data.map((item)=>{
            return(<div style={{display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column',padding:5,margin:5}}>

<div style={{display:'flex',justifyContent:'center',alignItems:'center',width:'100%',height:'100%'}}>
    <img src={`${serverURL}/images/${item.filelogo}`}  style={{objectFit:'cover',boxShadow:'1px 0px 10px 1px #dcdcdc',width:matches?'60%':'75%',height:matches?60:150,borderRadius:"50%"}}/>
</div>

<div style={{color:'rgb(54,54,54)',fontSize:matches?'2vw':'1.2vw',lineHeight:matches?'1.4rem':'2.2rem',fontWeight:matches?'bold':500,textAlign:'center',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',width:'100%'}}>
    {item.restaurantname}
</div>

<div style={{color:'rgb(28, 28, 28)',fontSize:matches?'1.5vw':'0.9vw',lineHeight:matches?'0.5rem':'1.2rem',fontWeight:matches?'bold':400,textAlign:'center',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',width:'100%'}}>
    {item.time}
</div>

            </div>)
        })

      }
      const handleRight=()=>{
        sliderRef.current.slickNext()
      }
      const handleLeft=()=>{
        sliderRef.current.slickPrev()
    }

return (<div style={{position:'relative',width:'100%',display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column',height:'25%',paddingTop:'3%',paddingBottom:'3%'}}>
   <div style={{color:'rgb(28, 28, 28)',
    fontSize: matches?'2.5vw':'2vw',
    lineHeight: 1.2,
    fontWeight:matches?'bold':500,
    margin: '0px 0px 1.8rem',width:'77%'}}>
Top Brands For You
   </div>
   
   {matches ?<></>: 
<div onClick={handleLeft} style={{cursor:'pointer',left:'10.5%',top:'48%',zIndex:2,position:'absolute',boxShadow:'2px 2px 2px grey',width:34,height:34,borderRadius:17,background:'#fff',display:'flex',justifyContent:'center',alignItems:'center'}}>
<KeyboardArrowLeftIcon />
</div>
}

    <div style={{width:'80%'}}>
    <Slider {...settings} ref={sliderRef}> 
    {showBrandList()}
    </Slider>
    </div>
    {matches?<></>:
    <div onClick={handleRight} style={{cursor:'pointer',right:'10.5%',top:'48%',zIndex:0,position:'absolute',boxShadow:'2px 2px 2px grey',width:34,height:34,borderRadius:17,background:'#fff',display:'flex',justifyContent:'center',alignItems:'center'}}>
<KeyboardArrowRightIcon />
</div>
}
</div>)

}