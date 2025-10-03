import { useState } from "react";
import Account from "../Account";
import DeliveryAddress from "../DeliveryAddress";
import FoodCard from "../FoodCard";
import { useSelector } from "react-redux";
import RestaurantHeaderComponent from "../RestaurantHeaderComponent";
import RestaurantSearchBarComponent from "../RestaurantSearchBarComponent";
import PaymentCard from "../PaymentCard";
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function ViewCards (){
     var theme=useTheme()
        const matches = useMediaQuery(theme.breakpoints.down('sm'));
            const matches2 = useMediaQuery(theme.breakpoints.down('md'));

 var cart=useSelector((state)=>state.cart)
  var user=useSelector((state)=>state.user)
  var userkeys=Object.keys(user).length

var foodList=Object.values(cart)
 const [refresh,setRefresh]=useState(false)
  const [openAddress,setOpenAddress]=useState(false)

  
    return(
    <div >
                 <RestaurantHeaderComponent screen={'ViewCards'}  />

    <div style={{width:'100%',height:matches?'100%':matches2?'100%':'100vh',background:'#dcdcdc',display:matches2?'':matches?'':'flex'}}>
        
        <div style={{width:matches?'70%':'55%',display:'flex',flexDirection:'column',marginRight:50}}>     
            
         {userkeys==0? <div style={{marginLeft:50,marginTop:50}}>
            <Account />   
        </div>
        :<></> }

        <div style={{marginLeft:50,marginTop:user!=undefined?50:20}}>
            <DeliveryAddress openAddress={openAddress} setOpenAddress={setOpenAddress}  />  
        </div>

        <div style={{marginLeft:50,marginTop:20}}>
            <PaymentCard />  
        </div>

</div>
<div style={{
  width: matches ? '76.5%' : matches2 ? '59%' : '25%',
  background: '#fff',
  margin: matches ? '10px 0px 0px 50px' : matches2 ? '10px 0px 0px 50px' : '50px 60px'
}}>
     <FoodCard  foodList={foodList} refresh={refresh} setRefresh={setRefresh} />  
  
 </div>

    </div>
    </div>)
}