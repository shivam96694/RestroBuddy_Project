import { DialogContent,Dialog,DialogActions } from "@mui/material"
import veg from '../../../assets/veg.png'
import { serverURL } from "../../../services/FetchNodeServices"
import close from '../../../assets/cancel.png'
import PlusMinus from './screens/PlusMinus';
import { useDispatch, useSelector } from 'react-redux';
import { useState } from "react"
export default function ImageAddCart({open,setOpen,item,refresh,setRefresh,setCartOpen,cartOpen,qty}){
   const handleCloseDialog=()=>{
    setOpen(false)
   }
     var dispatch=useDispatch()


   const[foodQty,setFoodQty]=useState(false)
   

   const handleQtyChange=(value,item)=>{


  if(value>=1)  
{ item['qty']=value
   setFoodQty(value)
  dispatch({type:'ADD_CART',payload:[item.fooditemid,item]})
  setCartOpen(true)}
else if(value==0)
{dispatch({type:'DELETE_CART',payload:[item.fooditemid]})
}
 setRefresh(!refresh)

}
   
   return(<Dialog style={{padding:0}} PaperProps={{sx:{borderRadius:"20px",width:'100%',maxHeight:'auto'}}} open={open} onClose={handleCloseDialog} maxWidth={'xs'}>
    <DialogContent style={{margin:0,padding:0,display:'flex',justifyContent:'center',alignItems:'center'}}>
         <div style={{position:'relative',width:'100%',display:'flex',flexDirection:'column'}}>

<div style={{position:'absolute',width:30,height:40,borderRadius:10,right:'auto',left:'90%',top:'2%'}}>  
   <img src={close} onClick={handleCloseDialog} style={{width:25,height:25,background:'#fff',borderRadius:'50%',marginLeft:'auto',boxShadow:'5px 5px 5px -8px ',cursor:'pointer',marginRight:10}} />
</div>
   <img src={`${serverURL}/images/${item.icon}`} style={{objectFit:'cover',width:'100%',height:250,borderTopLeftRadius:20,borderTopRightRadius:20}}  />


<div style={{display:'flex'}}>

<div style={{marginLeft:15,marginBottom:20,width:'50%'

}} >

<div style={{marginTop:10}}> 
   <img src={veg} style={{width:20,height:20}} />
</div>


<div style={{marginTop:2,fontSize:'18px',fontWeight:670,color:'#000'}}>
  {item.fooditemname} 
</div>

<div style={{marginTop:10,fontSize:'16px',color:'#000'}}>
  {item.offerprice>0?<div style={{display:'flex'}}><div><s>&#8377;{item?.price}</s></div> <div style={{fontWeight:700,marginLeft:'2%'}}>&#8377;{item?.price-item?.offerprice}</div><div style={{marginLeft:'2%', display:'flex',alignItems:'center',justifyContent:'center',background:'#6ab04c',paddingLeft:2,paddingRight:2,borderRadius:5,color:'#fff',fontSize:12,fontWeight:600}}>Save &#8377;{item.offerprice}</div></div>:<div style={{fontWeight:700}}>&#8377;{item?.price}</div>}

</div>

<div style={{ marginTop:10,display:'flex',alignItems:'center'}}>
<div style={{color:'rgb(17, 102, 73)',fontSize:13,fontWeight:800}}>★ 4.9</div>
<div style={{fontSize:12,fontWeight:700,color:'rgba(2, 6, 12, 0.6)'}}>(95)</div>
</div>

<div style={{marginTop:8,color:'rgba(2, 6, 12, 0.6)',fontSize:'16px',marginBottom:10}}>
   {item?.ingredients}
</div>

</div>

<div style={{display:'flex',justifyContent:'center',alignItems:'center',marginBottom:20,width:'30%'}}>
    <PlusMinus qty={qty} onChange={(value)=>handleQtyChange(value,item)} width='30%' qtytype={item.quantitytype}  />
  
</div>
   

</div>

    </div>
    </DialogContent>
 
    </Dialog>)
}