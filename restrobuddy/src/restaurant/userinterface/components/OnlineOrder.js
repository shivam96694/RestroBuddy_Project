import direction  from "../../../assets/traffic-sign.png";
import share  from "../../../assets/share.png"
import review  from "../../../assets/chat.png";
import pdcimage1  from "../../../assets/pfc1.avif"
import pdcimage2  from "../../../assets/pfc2.avif"
import pdcimage3  from "../../../assets/pfc3.avif"
import pdcimage4  from "../../../assets/pfc4.avif"
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import OnlineCategory from "./OnlineCategory";
import OnlineInfo from "./OnlineInfo";
import MenuTab from "./MenuTab";
import { postData } from "../../../services/FetchNodeServices";
import { useState,useEffect } from "react";
import { useParams } from "react-router-dom";
import OnlinePhotos from "./OnlinePhotos";
import RestaurantHeaderComponent from "./RestaurantHeaderComponent";
export default function OnlineOrder(){
    var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));  
      const matches2 = useMediaQuery(theme.breakpoints.down('md'));

var param=useParams()

  const [restaurantData,setRestaurantData]=useState({})
    const fetchAllRestaurnat=async()=>{
        var res=await postData('userinterface/user_fetch_ambience_by_restaurantid',{restaurantid:param?.restaurantid})
        console.log('res:',res.data)
        if(res.status)
        {setRestaurantData(res.data)}
        else
        {alert ('Unable to fetch restaurant details')}

    }
    
     useEffect(function(){
fetchAllRestaurnat()
    },[])

    console.log('restaurantData:',restaurantData)
   var order=[
    {orderid:1,restaurantname:'Param Food Complex',diningrating:"4.2 ★",diningratingno:'398',diningratingname:'Dining Ratings',deliveryrating:"4.3 ★",deliveryratingno:'2.3k',deliveryratingname:'Delivery Ratings',foodcategory:'Chinese, South Indian, North Indian, Italian, Fast Food, Street Food, Bakery, Beverages',address:'Basant Vihar Colony, Lashkar, Gwalior',timing:'Opens tomorrow at 8am',mobilenumber:'+917400737722'},
   ]

   var orderinfo=[
    {orderinfoid:1,orderinfname:'Direction',logo:direction},
    {orderinfoid:2,orderinfname:'Share',logo:share},
    {orderinfoid:3,orderinfname:'Reviews',logo:review},

   ]

   var photos=[
    {photoid:1,logo1:pdcimage1 ,logo2:pdcimage2 ,logo3:pdcimage3 ,logo4:pdcimage4}
   ]


    return (<div>

        <div style={{width:"100%", height: '30px', padding:matches?'5px 5px 5px 5px': '10px',marginRight:30,marginBottom:matches?90:matches2?90:40}}>
      <RestaurantHeaderComponent  />
  </div>

<div >
    <OnlineCategory data={restaurantData} />
</div>

{
    <div style={{marginTop:10}}>
    <OnlineInfo data={orderinfo} />
</div>
}
{
<div >
    
   <OnlinePhotos  data={restaurantData} />
</div>
}
{
    <div>
        <MenuTab rest={param}  />
        </div>
}
    </div>)
}
