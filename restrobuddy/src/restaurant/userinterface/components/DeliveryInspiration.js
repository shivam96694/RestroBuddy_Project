/*import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

export default function DeliveryInspiration({data,title})
{  var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));

    
    const deliveryList=()=>{
    return data.map((item)=>{
        return (
<div key={item.id}  style={{display:'flex',justifyContent:'center',alignItems:'center',width:'160px',height:'200px',background:'#f8f8f8',cursor:'pointer',flexDirection:'column',paddingRight:10,paddingLeft:15,marginBottom:20}}>

<div style={{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center'}}>
<img src={item.logo} style={{objectFit:'contain',width:'95%',height:'auto',borderRadius:'50%'}}/>
</div>

<div style={{fontSize:20,fontWeight:500}}>
    {item.name}
    </div>
    

</div>

        )
    })
}
  
return (
    <div style={{width:'100%',background: '#f8f8f8',fontSize:30,fontWeight:500,color:'#1c1c1c'}}>
       <div style={{width:matches?'100%':'48%',display:'flex',justifyContent:'center',alignItems:'center',padding:3,marginTop:40,marginBottom:15}}>
       {title  }
       </div>
       
        
        <div style={{width:'90%',display:'flex',flexWrap:'wrap',justifyContent:'center',marginTop:5,background: '#f8f8f8',marginBottom:55}}>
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
import { useState } from 'react';
export default function DeliveryInspiration({data}){
    var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('md'));
   const sliderRef=useRef()
   const [currentSlide, setCurrentSlide] = useState(0);

   
    var settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 1,
        arrows:false,
        afterChange: (index) => setCurrentSlide(index),

      };
    const showFoodList=()=>{
        return data.map((item,index)=>{
      return(<div key={index} style={{display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column',padding:5,margin:5}}>
     <div style={{display:'flex',justifyContent:'center',alignItems:'center',width:'100%'}}>
<img src={`${serverURL}/images/${item.logo}`}  style={{objectFit:'cover',width:'75%',height:'75%',borderRadius:"50%"}}/>
     </div>

<div style={{color:'rgb(54,54,54)',fontSize:matches?'2vw':'1.3vw',lineHeight:'2.2rem',fontWeight:matches?'bold':500,textAlign:'center',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',width:'100%',textAlign:'center'}}>
    {item.name}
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

return (<div style={{position:'relative',width:'100%',display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column',background:'#f8f8f8',height:'25%',paddingTop:'3%',paddingBottom:'3%'}}>
   
   <div style={{color:'rgb(28, 28, 28)',
    fontSize: matches?'2.5vw':'2vw',
    lineHeight: 1.2,
    fontWeight:matches?'bold':500,
    margin: '0px 0px 1.8rem',width:'77%'}}>
      Inspiration for your first order
   </div>

{matches ?<></>: 
<div onClick={handleLeft} style={{cursor:'pointer',left:'10.5%',top:'50%',zIndex:2,position:'absolute',boxShadow:'2px 2px 2px grey',width:34,height:34,borderRadius:17,background:'#fff',display:'flex',justifyContent:'center',alignItems:'center'}}>
<KeyboardArrowLeftIcon />
</div>
}

    <div style={{width:"80%"}}>
    

     <Slider {...settings} ref={sliderRef}>  

    {showFoodList()}


</Slider>
</div>
{matches?<></>:
<div onClick={handleRight} style={{cursor:'pointer',right:'10.5%',top:'50%',zIndex:2,position:'absolute',boxShadow:'2px 2px 2px grey',width:34,height:34,borderRadius:17,background:'#fff',display:'flex',justifyContent:'center',alignItems:'center'}}>
<KeyboardArrowRightIcon />
</div>
}
</div>)
}







/*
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
import { useState } from 'react';

export default function DeliveryInspiration({data}){
    var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('md'));
    const sliderRef=useRef()
    const [currentSlide, setCurrentSlide] = useState(0);

    var settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 1,
        arrows: false,
        afterChange: (current) => setCurrentSlide(current),
    };

    const showFoodList=()=>{
        return data.map((item,index)=>{
            return(
                <div key={index} style={{display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column',padding:5,margin:5}}>
                    <div style={{display:'flex',justifyContent:'center',alignItems:'center',width:'100%'}}>
                        <img src={`${serverURL}/images/${item.logo}`} style={{objectFit:'cover',width:'75%',height:'75%',borderRadius:"50%"}}/>
                    </div>
                    <div style={{color:'rgb(54,54,54)',fontSize:matches?'2vw':'1.5vw',lineHeight:'2.2rem',fontWeight:matches?'bold':500,textAlign:'center',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',width:'100%',textAlign:'center'}}>
                        {item.name}
                    </div>
                </div>
            )
        })
    }

    const handleRight=()=>{
        sliderRef.current.slickNext()
    }

    const handleLeft=()=>{
        sliderRef.current.slickPrev()
    }

    return (
        <div style={{position:'relative',width:'100%',display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column',background:'#f8f8f8',height:'25%',paddingTop:'3%',paddingBottom:'3%'}}>
            <div style={{
                color:'rgb(28, 28, 28)',
                fontSize: matches?'2.5vw':'2vw',
                lineHeight: 1.2,
                fontWeight:matches?'bold':500,
                margin: '0px 0px 1.8rem',
                width:'77%'
            }}>
                Inspiration for your first order
            </div>

            { Left Arrow - only show when not on first slide }
            {!matches && currentSlide > 0 && (
                <div 
                    onClick={handleLeft} 
                    style={{
                        cursor:'pointer',
                        left:'10.5%',
                        top:'50%',
                        zIndex:2,
                        position:'absolute',
                        boxShadow:'2px 2px 2px grey',
                        width:34,
                        height:34,
                        borderRadius:17,
                        background:'#fff',
                        display:'flex',
                        justifyContent:'center',
                        alignItems:'center'
                    }}>
                    <KeyboardArrowLeftIcon />
                </div>
            )}

            <div style={{width:"80%"}}>
                <Slider {...settings} ref={sliderRef}>  
                    {showFoodList()}
                </Slider>
            </div>

            {/* Right Arrow - only show when not on last slide }
            {!matches && currentSlide < data.length - settings.slidesToShow && (
                <div 
                    onClick={handleRight} 
                    style={{
                        cursor:'pointer',
                        right:'10.5%',
                        top:'50%',
                        zIndex:2,
                        position:'absolute',
                        boxShadow:'2px 2px 2px grey',
                        width:34,
                        height:34,
                        borderRadius:17,
                        background:'#fff',
                        display:'flex',
                        justifyContent:'center',
                        alignItems:'center'
                    }}>
                    <KeyboardArrowRightIcon />
                </div>
            )}
        </div>
    )
}*/

/*
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import { useRef, useState } from "react";
import { serverURL } from "../../../services/FetchNodeServices"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React from "react";
import Slider from "react-slick";
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';

export default function DeliveryInspiration({ data }) {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down('md'));
  const sliderRef = useRef();
  const [currentSlide, setCurrentSlide] = useState(0);

  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    arrows: false,
    afterChange: (index) => setCurrentSlide(index),
  };

  const showFoodList = () => {
    return data.map((item, index) => (
      <div key={index} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', padding: 5, margin: 5 }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
          <img src={`${serverURL}/images/${item.logo}`} style={{ objectFit: 'cover', width: '75%', height: '75%', borderRadius: "50%" }} />
        </div>
        <div style={{
          color: 'rgb(54,54,54)', fontSize: matches ? '2vw' : '1.5vw', lineHeight: '2.2rem',
          fontWeight: matches ? 'bold' : 500, textAlign: 'center', overflow: 'hidden',
          textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%'
        }}>
          {item.name}
        </div>
      </div>
    ));
  };

  const handleRight = () => {
    sliderRef.current.slickNext();
  };

  const handleLeft = () => {
    sliderRef.current.slickPrev();
  };

  return (
    <div style={{
      position: 'relative', width: '100%', display: 'flex', justifyContent: 'center',
      alignItems: 'center', flexDirection: 'column', background: '#f8f8f8', height: '25%',
      paddingTop: '3%', paddingBottom: '3%'
    }}>
      <div style={{
        color: 'rgb(28, 28, 28)', fontSize: matches ? '2.5vw' : '2vw', lineHeight: 1.2,
        fontWeight: matches ? 'bold' : 500, margin: '0px 0px 1.8rem', width: '77%'
      }}>
        Inspiration for your first order
      </div>

      {/* Left Arrow }
      {!matches && currentSlide !== 0 && (
        <div onClick={handleLeft} style={{
          cursor: 'pointer', left: '10.5%', top: '50%', zIndex: 2, position: 'absolute',
          boxShadow: '2px 2px 2px grey', width: 34, height: 34, borderRadius: 17,
          background: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center'
        }}>
          <KeyboardArrowLeftIcon />
        </div>
      )}

      <div style={{ width: "80%" }}>
        <Slider {...settings} ref={sliderRef}>
          {showFoodList()}
        </Slider>
      </div>

      {/* Right Arrow }
      {!matches && (
        <div onClick={handleRight} style={{
          cursor: 'pointer', right: '10.5%', top: '50%', zIndex: 2, position: 'absolute',
          boxShadow: '2px 2px 2px grey', width: 34, height: 34, borderRadius: 17,
          background: '#fff', display: 'flex', justifyContent: 'center', alignItems: 'center'
        }}>
          <KeyboardArrowRightIcon />
        </div>
      )}
    </div>
  );
}*/
