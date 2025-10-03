import { serverURL } from '../../../services/FetchNodeServices';
import PlusMinus from './screens/PlusMinus';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ItemAddCart from './ItemAddCart';
import { useState } from 'react';
import FloatingCart from './FloatingCart';
import { useDispatch, useSelector } from 'react-redux';
import veg from '../../../assets/veg.png'
import nonveg from '../../../assets/nonveg.png'
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function FoodComponentPaymentCart({item,refresh,setRefresh,setCartOpen,cartOpen}){
     var theme=useTheme()
          const matches = useMediaQuery(theme.breakpoints.down('sm'));
           const matches2 = useMediaQuery(theme.breakpoints.down('md'));

const[foodQty,setFoodQty]=useState(false)
  var dispatch=useDispatch()




const handleQtyChange=(value,item)=>{


  if(value>=1)  
{ item['qty']=value
   setFoodQty(value)
  dispatch({type:'ADD_CART',payload:[item.fooditemid,item]})
}
else if(value==0)
{dispatch({type:'DELETE_CART',payload:[item.fooditemid]})
}
 setRefresh(!refresh)

}

    return( <div style={{display:'flex',marginTop:10,width:'100%',justifyContent:'center',alignItems:'center'}}>

          
<div style={{width:'10%',marginRight:'auto'}}>{(item?.foodtype)?.toLowerCase().includes('non-veg') || 
        (item?.foodtype)?.toLowerCase().includes('non vegetarian') ?
         <img src={nonveg} style={{width:10,height:10,marginRight:5}}/> :
         <img src={veg} style={{width:20,height:20,marginRight:5}}/>
       } 
       </div>
        
        <div style={{display:'flex',width:'100%',justifyContent:'center',alignItems:'center'}}>
        
        <div style={{width:matches?'35%':'30%',marginRight:matches?15:15}}>
            {item?.fooditemname}
            <div style={{alignItems:'center',display:'flex',fontSize:12}}>Customize <ChevronRightIcon style={{fontSize:15,color:'orange'}} />  </div>
        </div>
        
        <div style={{width:matches?'20%':'30%',marginRight:matches?30:matches2?15:15}}>
  <PlusMinus qty={item?.qty} onChange={(value)=>handleQtyChange(value,item)} width={matches?'30%':'30%'} pmwidth={matches?'150%':'90%'} qtytype={item.quantitytype}  />
        </div>
        
        <div style={{width:matches?'50%':'30%'}}>
            {item.offerprice>0?<div style={{fontWeight:700}}>&#8377;{((item?.price-item?.offerprice)*item?.qty).toFixed(2)}</div>:<div style={{fontWeight:700}}>&#8377;{(item?.price*item?.qty).toFixed(2)}</div>}

        </div>
        
        </div>
               
        

      
       </div>
       
    )
}