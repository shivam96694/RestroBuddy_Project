import { serverURL } from '../../../services/FetchNodeServices';
import PlusMinus from './screens/PlusMinus';
import ImageAddCart from './ImageAddCart';
import ItemAddCart from './ItemAddCart';
import { useState } from 'react';
import FloatingCart from './FloatingCart';
import { useDispatch, useSelector } from 'react-redux';
import veg from '../../../assets/veg.png'
import nonveg from '../../../assets/nonveg.png'
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function FoodComponent({item,refresh,setRefresh,setCartOpen,cartOpen}){
  
    var theme=useTheme()
        const matches = useMediaQuery(theme.breakpoints.down('sm'));
                const matches2 = useMediaQuery(theme.breakpoints.down('md'));

  var product=useSelector((state)=>state.cart)[item.fooditemid]
    const [open,setOpen]=useState(false)
   const [food,setFood]=useState('')
const[foodQty,setFoodQty]=useState(false)
  var dispatch=useDispatch()

   const handleOpenImageDialog=(item)=>{
    setFood(item)
    setOpen(true)
   }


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

    return( <div style={{display:'flex',marginTop:20,width:'100%'}}>

        <div style={{display:'flex',width:matches?'10%':matches2?'60%':'70%'}}>
       
           <div style={{display:'flex',justifyContent:'center',flexDirection:'column',position:'relative'}}> 
           <img src={`${serverURL}/images/${item?.icon}` } style={{width:'110px',height:'110px',borderRadius:50,cursor:'pointer'}} onClick={()=>handleOpenImageDialog(item)} />
           
       </div>
           <div style={{display:'flex',flexDirection:'column',marginLeft:matches?5:15,marginTop:15}}>
       
             <div style={{display:'flex',alignItems:'center', fontWeight:'bold'}}>
       {(item?.foodtype)?.toLowerCase().includes('non-veg') || 
        (item?.foodtype)?.toLowerCase().includes('non vegetarian') ?
         <img src={nonveg} style={{width:20,marginRight:5}}/> :
         <img src={veg} style={{width:20,marginRight:5}}/>
       }     {item?.fooditemname}</div>
           
                <div style={{color:'rgb(79, 79, 79)',fontSize:'15px',width:'100%',marginTop:3}}>
                           
                         {item.offerprice>0?<div style={{display:'flex'}}><div><s>&#8377;{item?.price}</s></div> <div style={{fontWeight:700,marginLeft:'5%'}}>&#8377;{item?.price-item?.offerprice}</div><div style={{marginLeft:'5%', display:'flex',alignItems:'center',justifyContent:'center',background:'#6ab04c',paddingLeft:2,paddingRight:2,borderRadius:5,color:'#fff',fontSize:12,fontWeight:600}}>Save &#8377;{item.offerprice}</div></div>:<div style={{fontWeight:700}}>&#8377;{item?.price}</div>}
              </div>
                     <div style={{marginTop:8}}> {item?.ingredients}</div>
                       
       
           </div>
       
       </div>
<div style={{width:matches?'90%':matches2?'42%':'40%',display:'flex',position:matches?'relative':'',marginTop:matches?90:'',right:matches?90:''}}>
  <PlusMinus qty={product?.qty==undefined?0:product?.qty} onChange={(value)=>handleQtyChange(value,item)} width={'20%'} pmwidth={'40%'} qtytype={item.quantitytype}  />
  <ImageAddCart qty={product?.qty==undefined?0:product?.qty} open={open} setOpen={setOpen} item={food} cartOpen={cartOpen} setCartOpen={setCartOpen} refresh={refresh} setRefresh={setRefresh} />
         <FloatingCart  cartOpen={cartOpen} setCartOpen={setCartOpen} />    

</div>
       </div>
       
    )
}