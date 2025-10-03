/*
import { useState } from "react"

export default function PlusMinus({width,pmwidth,qtytype}){
  const [value,setValue]=useState(0)
  const handlePlus=()=>{
    setValue((prev)=>prev+1)
  }

   const handleMinus=()=>{
    if(value!=0)
    setValue((prev)=>prev-1)
  }

    return(<div style={{display:'flex',justifyContent:'center',alignItems:'center',width:'100%',flexDirection:'column'}}>
    {value==0?
         <div onClick={handlePlus} style={{marginLeft:'auto',marginTop:30,background:'green',width:width,height:25,color:'#fff',borderRadius:5,cursor:'pointer',fontWeight:'bold',padding:3,display:'flex',justifyContent:'center',alignItems:'center'}}>
Add
    </div>:         <div style={{marginLeft:'auto',marginTop:30,background:'green',width:pmwidth,height:25,color:'#fff',borderRadius:5,cursor:'pointer',fontWeight:'bold',padding:5,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
      
            <div onClick={handleMinus} style={{width:'100%',display:'flex',justifyContent:'center',alignItems:'center',padding:10,fontSize:20}}>−</div>
             <div style={{width:'100%',display:'flex',justifyContent:'center',alignItems:'center',padding:10}}>  {value}</div>
              <div onClick={handlePlus} style={{width:'100%',display:'flex',justifyContent:'center',alignItems:'center',padding:10,fontSize:20}}>+</div>
            
    </div>
}
<div style={{fontSize:12,color:'grey',marginLeft:'auto',display:'flex',justifyContent:'space-between',alignItems:'center',background:'red',width:'10%'}}>{qtytype!='Fixed'?'Customize':''}</div>
    </div>)
}
*/

import { useEffect, useState } from "react"
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
export default function PlusMinus({width,pmwidth,qtytype,qty,...props})
{   const [value,setValue]=useState(0)
    useEffect(function(){
      setValue(qty)
    },[qty])
 const handlePlus=()=>{
  var c=value+1
    setValue(c)
    props.onChange(c)

  }

   const handleMinus=()=>{
      var c=value

    if(c>=0)
{  c=value-1
    setValue(c)
  props.onChange(c)
} 
 }
    return(<div style={{cursor:'pointer',flexDirection:'column',display:'flex',justifyContent:'center',alignItems:'center',width:'100%'}}>
        {value==0?
        <div onClick={handlePlus} style={{background:'#6ab04c',borderRadius:5,display:'flex',justifyContent:'center',width:width,height:25,padding:5}}>

             <span style={{color:'#fff',fontWeight:'bold'}}>ADD</span>
            </div>:<div style={{color:'#fff',fontWeight:'bold', background:'#6ab04c',borderRadius:5,display:'flex',justifyContent:'space-between',width:pmwidth,height:25,padding:5}}>
                 
                    <div onClick={handleMinus} style={{width:'100%',display:'flex',justifyContent:'center',alignItems:'center',padding:5}}  ><RemoveIcon/></div>
                    <div style={{width:'100%',display:'flex',justifyContent:'center',alignItems:'center',padding:5}}>{value}</div>
                    <div onClick={handlePlus} style={{width:'100%',display:'flex',justifyContent:'center',alignItems:'center',padding:5}}><AddIcon/></div>
                 
                </div>}
               <div style={{fontWeight:700,fontSize:8,color:'grey'}}>{qtytype!='Fixed'?'Customize':''}</div> 
 </div>
    )
 
}