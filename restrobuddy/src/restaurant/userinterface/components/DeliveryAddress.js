import FmdGoodIcon from '@mui/icons-material/FmdGood';
import { useSelector } from 'react-redux';
import { useState,useEffect } from 'react';
import { postData } from '../../../services/FetchNodeServices';
import delivery from '../../../assets/delivery5.jpeg'
import AddAddress from './AddAddress';
import ShowAllAddress from '../showAllAddress';
import Address from '../../../restaurant/userinterface/components/Address';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function DeliveryAddress ({openAddress,setOpenAddress}){
      var theme=useTheme()
        const matches = useMediaQuery(theme.breakpoints.down('sm'));
            const matches2 = useMediaQuery(theme.breakpoints.down('md'));

   const [address,setAddress]=useState([])
    var user=useSelector((state)=>state.user)
    console.log("xxxxxxxxxxxxxxxxxx",user?.mobileno)
     const fetchAddress=async()=>{
    var response=await postData('userinterface/user_address',{mobileno:user?.mobileno})
    setAddress(response.data)
 }
 useEffect(function(){
    fetchAddress()
 },[user])
    return(
        <div style={{position:'relative'}}>
        <div style={{width:'100%',height:'auto',background:'#fff',padding:'35px 40px 39px'}}>
    <img src={delivery} style={{width:40,position:'absolute',right:'98.9%',top:'35%',boxShadow:'2px 2px 2px 0px #dcdcdc'}} />

<div style={{width:'100%',display:'flex',flexDirection:'column'}}>

   

<div style={{fontSize:18,fontWeight:700,width:matches?'100%':'60%',color:'grey'}}>    
Delivery Address
</div>
</div>
    

<div style={{display:matches?'':'flex',width:'100%'}}>
       <div style={{width:matches?'70%':matches2?'50%':'30%'}}>
                 <AddAddress openAddress={openAddress} setOpenAddress={setOpenAddress}/>
</div>
<div style={{width:matches?'100%':'30%',marginLeft:matches?0:10,marginTop:matches?5:0}}>
  <ShowAllAddress address={address}  />
  </div>
</div>


        </div>
        </div>
   )
}