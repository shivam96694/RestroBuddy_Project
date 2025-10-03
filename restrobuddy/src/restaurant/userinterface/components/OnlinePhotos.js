/*import { useState } from "react"
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function OnlinePhotos({data}){
     var theme=useTheme()
        const matches = useMediaQuery(theme.breakpoints.down('sm'));
    
   const [getScale,setScale]=useState(null)


    const photoList=()=>{
        return data.map((item)=>{
return(<div key={item.photoid} elevation={getScale==item.photoid?20:10} onMouseOver={()=>setScale(item.photoid)} onMouseLeave={()=>setScale('null')} style={{transition: 'transform 0.3s',  transform: getScale === item.photoid ? 'scale(1.05)' : 'scale(1)',width:'100%'}}>
<div style={{width:'100%',display:'flex',justifyContent:'center',alignItems:'center',cursor:'pointer'}}>

<div >
    <img src={item.logo1} style={{objectFit:'contain',width:650,height:340}}/>
</div>

<div style={{marginTop:5,marginRight:5}}>
    <img src={item.logo2} style={{objectFit:'contain',width:200,height:170}} />
    <img src={item.logo3} style={{objectFit:'contain',width:200,height:170}} />
</div>

<div style={{marginRight:40}}>
<img src={item.logo4}  style={{width:200,height:340}}/>
</div>

</div>


</div>)

        })
    }

    return(
        <div style={{width:'100%',justifyContent:'center',display:'flex',flexDirection:'column',alignItems:'center'}}>
    <div style={{display:"flex",flexWrap:'wrap',width:"70%"}}>
    
    {photoList()}
       </div>
        </div>
    )
}*/

/*

import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
export default function OnlinePhotos({data}){
    const photoList=()=>{
        return data.map((item)=>{
            return (<div style={{display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column'}}>
                 <div style={{
                display: 'flex',
                width: '70%',
                alignItems: 'center',
                gap: '16px' // spacing between elements
            }}>
                {data.map((item) => (
                    <React.Fragment key={item.img}>
                        {/* Logo 1 - on the left }
                        <img 
                            src={item.logo1} 
                            alt={item.title} 
                            style={{ 
                                width: '100%', 
                                height: '325px', 
                                objectFit: 'cover',
                                flex: 1 
                            }} 
                        />
                        
                        {/* Container for vertically stacked logo2 and logo3 }
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            flex: 1,
                            gap: '16px' // vertical spacing between logo2 and logo3
                        }}>
                            <img 
                                src={item.logo2} 
                                alt={item.title} 
                                style={{ 
                                    width: '100%', 
                                    height: '150px', // half of original height
                                    objectFit: 'cover' 
                                }} 
                            />
                            <img 
                                src={item.logo3} 
                                alt={item.title} 
                                style={{ 
                                    width: '100%', 
                                    height: '150px', // half of original height
                                    objectFit: 'cover' 
                                }} 
                            />
                        </div>
                        
                        {/* Logo 4 - on the right }
                        <img 
                            src={item.logo4} 
                            alt={item.title} 
                            style={{ 
                                width: '100%', 
                                height: '325px', 
                                objectFit: 'cover',
                                flex: 1 
                            }} 
                        />
                    </React.Fragment>
                ))}
            </div>

                </div>)
        })
    }
    return( <div style={{width:'100%',justifyContent:'center',display:'flex',flexDirection:'column',alignItems:'center'}}>
        <div style={{display:"flex",flexWrap:'wrap',width:"70%"}}>
        
        {photoList()}
        </div>
    </div>)
}*/


/*
import React from 'react';  // Add this import
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import { serverURL } from '../../../services/FetchNodeServices';
export default function OnlinePhotos({data}){
  

var resimg=data[0]?.pictures.split(",")
    const photoList=()=>{
        
        return resimg.map((item)=>{
            return (<div style={{display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column'}}>
                 <div style={{
                display: 'flex',
                width: '100%',
                alignItems: 'center',
                gap: '2px' 
            }}>
                {resimg.map((item) => (
                    <div style={{display:'flex',gap:3}}>
                   
                        <img 
                            src={`${serverURL}/images/${item}`} 
                            alt={item.title} 
                            style={{ 
                                width: '60%', 
                                height: '325px', 
                                objectFit: 'cover',
                                flex: 1 
                            }} 
                        />
                        
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            flex: 1,
                            gap: '4px' 
                        }}>
                            <img 
                                src={`${serverURL}/images/${item}`} 
                                alt={item.title} 
                                style={{ 
                                    width: '100%', 
                                    height: '160px',
                                    objectFit: 'cover' 
                                }} 
                            />
                            <img 
                                src={`${serverURL}/images/${item}`} 
                                alt={item.title} 
                                style={{ 
                                    width: '100%', 
                                    height: '160px', 
                                    objectFit: 'cover' 
                                }} 
                            />
                        </div>
                        
                        <img 
                            src={`${serverURL}/images/${item}`} 
                            alt={item.title} 
                            style={{ 
                                width: '20%', 
                                height: '325px', 
                                objectFit: 'cover',
                                flex: 1 
                            }} 
                        />
                    </div>
                ))}
            </div>

                </div>)
        })
    }
    return( <div style={{width:'100%',justifyContent:'center',display:'flex',flexDirection:'column',alignItems:'center'}}>
        <div style={{display:"flex",flexWrap:'wrap',width:"70%"}}>
        
        {photoList()}
        </div>
    </div>)
}*/

import { ImageList, ImageListItem } from "@mui/material";
import { serverURL } from "../../../services/FetchNodeServices";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

export default function OnlinePhotos({ data }) {
  var theme=useTheme()
console.log('data:',data)
 var resimg=data?.pictures?.split(",")
 console.log('resimg:',resimg)
 console.log('pictures:',data.pictures) 

  /*var imgs =
    [
      { cols: 4, rows: 2 },
      { cols: 1, rows: 1 },
      {  cols: 1, rows: 2 }, 
      {  cols: 1, rows: 1 },
    ]*/
    
  const matches = useMediaQuery(theme.breakpoints.down('md'));
 var imgs = matches? [
      { cols: 3, rows: 1.5 },
      { cols: 3, rows: 1.5},
      { cols: 3, rows: 1.5 },
      { cols: 3, rows: 1.5 },
    ]
  : [
      { cols: 4, rows: 2 },
      { cols: 1, rows: 1 },
      { cols: 1, rows: 2 },
      { cols: 1, rows: 1 },
    ];

  return (
    <div style={{display: "flex",justifyContent: "center",width:'100%'}}>
    <ImageList style={{width:matches?'90%':'72%',height:'50%',overflow: "hidden"}}
     variant="quilted"
     cols={6}
     rowHeight={160}
    >
    {resimg?.map((item,i) => (
     
    <ImageListItem
    key={i}
    cols={imgs[i].cols}
    rows={imgs[i].rows}
    >
      
    <img src={`${serverURL}/images/${item}`} style={{width: "100%",height:"100%",objectFit: "cover",cursor:'pointer',transition: 'transform 0.5s ease'}}
     onMouseOver={(e) => {
      e.currentTarget.style.transform = 'scale(1.1)'
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = 'scale(1)'
    }}/>
    </ImageListItem>
    ))}
    </ImageList>
  </div>
  );
   
}