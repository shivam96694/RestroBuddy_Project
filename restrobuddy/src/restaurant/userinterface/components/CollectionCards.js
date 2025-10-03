import { serverURL } from '../../../services/FetchNodeServices'
import { useRef } from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import { useState } from 'react';
import ArrowRightIcon from '@mui/icons-material/ArrowRight';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
export default function CollectionCards({data}){
        var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));

const sliderRef=useRef()
const [currentSlide,setCurrentSlide]=useState(0)

    var settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow:matches?2: 4,
        slidesToScroll:matches?2: 1,
        arrows:false,
        afterChange: (index) => setCurrentSlide(index),

      };

    const collection=()=>{
         
        return data.map((item)=>{
            
            return(<div style={{display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column'}}>
             
                <div style={{position:'relative',width:'100%',height:'20rem',display:'flex',justifyContent:'center',alignItems:'center',padding:5,cursor:'pointer',overflow:'hidden'}}>
                    <img src={`${serverURL}/images/${item.logo}`} style={{objectFit:'cover',width:'90%',height:'100%',borderRadius:'3%'}} />
                

                <div style={{position:'absolute',bottom:5,left:20,padding:"12px",color:'#fff',background: "linear-gradient(to top, rgba(0,0,0,0.4), rgba(0,0,0,0.2))",}}>
             
              <div style={{ fontSize: "1.1rem", fontWeight: 400 }}>{item.name}</div>
            <div style={{ fontSize: "0.95rem", marginTop: 4,display:'flex',alignItems:'center'}}>
           {item.places}
           <ArrowRightIcon style={{ fontSize: "1.3rem", marginLeft: 6 }}/>
           </div>
</div>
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
    return(<div style={{display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',background:'#f8f8f8'}}>
         <div style={{color:'rgb(28, 28, 28)',fontSize:matches?'3vw': '2vw',lineHeight: 1.2,fontWeight:matches?700:500,margin:matches?'15px 0px 0.8rem': '15px 0px 1.8rem',width:'77%'}}>
    Collections
    </div>
    <div style={{display:'flex',justifyContent:'flex-start',width:'77%',marginBottom:20}}>
        <div style={{fontSize:matches ? '12px':'18px',fontWeight:matches ? 500:300,lineHeight:matches ? '15px':'25.2px',textTransform:'none',color:'rgb(54, 54, 54)'}}>
Explore curated lists of top restaurants, cafes, pubs, and bars in Gwalior, based on trends
        </div>
        <div style={{fontSize:matches ? '10px':'18px',fontWeight:matches ? 500:300,marginLeft:'auto',color:'red',cursor:'pointer',display:'flex',justifyContent:'center',alignItems:'center'}}>
All collections Gwalior <KeyboardArrowRightIcon style={{ fontSize: '1.2vw', marginLeft: 4 }} />
        </div>
    </div>
        <div style={{display:'flex',justifyContent:'center',alignItems:'center',position:'relative',width:'100%'}}>

<div onClick={handleLeft} style={{cursor:'pointer',left:'10%',top:'45%',zIndex:2,position:'absolute',boxShadow:'2px 2px 2px grey',width:34,height:34,borderRadius:17,background:'#fff',display:'flex',justifyContent:'center',alignItems:'center'}}>
<KeyboardArrowLeftIcon />
</div>

      <div style={{width:'80%'}}>
        <Slider {...settings} ref={sliderRef}>  
        {collection()}
        </Slider>
        </div> 
     
     <div onClick={handleRight} style={{cursor:'pointer',right:'9.5%',top:'45%',zIndex:2,position:'absolute',boxShadow:'2px 2px 2px grey',width:34,height:34,borderRadius:17,background:'#fff',display:'flex',justifyContent:'center',alignItems:'center'}}>
     <KeyboardArrowRightIcon />
     </div>

    </div>
    </div>)
    
}