
import DeliveryInspiration from './DeliveryInspiration'
import DeliveryTopBrands from './DeliveryTopBrands'
import DeliveryFilter from './DeliveryFilter'
import filter2 from '../../../assets/icons8-filter-30.png'
import downslide from '../../../assets/icons8-down-24.png'
import RestaurantComponent  from '../components/screens/RestaurantComponent'
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useEffect,useState } from 'react'
import { postData } from '../../../services/FetchNodeServices'
export default function DeliveryList({city,text})
{  const [restaurantList,setRestaurantList]=useState([])
    const fetchAllRestaurnat=async()=>{
        var res=await postData('userinterface/user_fetch_restaurant_by_city',{cityid:city?.cityid})
        if(res.status)
        {setRestaurantList(res.data)}
        else
        {alert ('Unable to fetch restaurant details')}

    }

     const [restaurantData,setRestaurantData]=useState([])
    const fetchAllRestaurnatAmbience=async()=>{
        var res=await postData('userinterface/user_fetch_restaurant_by_city_category',{cityid:city?.cityid,category:text})
        if(res.status)
        {setRestaurantData(res.data)}
        else
        {alert ('Unable to fetch restaurant details')}

    }
    
    
  

    var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('md'));

   



    var data=[
        {id:1,name:'Pizza',logo:'img1.avif'},
        {id:2,name:'Biryani',logo:'img2.avif'},
        {id:3,name:'Burger',logo:'img3.avif'},
        {id:4,name:'Rolls',logo:'img4.avif'},
        {id:5,name:'Cake',logo:'img5.avif'},
        {id:6,name:'Thali',logo:'img6.avif'},
        {id:7,name:'Momos',logo:'img7.avif'},
        {id:8,name:'Noodles',logo:'img8.avif'},
        {id:9,name:'sweets',logo:'img9.avif'},
        {id:10,name:'Dosa',logo:'img10.avif'},

    ]

    useEffect(function(){
fetchAllRestaurnat()
fetchAllRestaurnatAmbience()
    },[])

  



    var filter=[
        {id:1,name:'Filter',logo:filter2},
        {id:2,name:"Pure Veg"},
        {id:3,name:"Cuisines",logo:downslide},

    ]

    return(<div>


        







{
<div style={{width:'100%',display:'flex',justifyContent:'center',alignItems:'center',marginBottom:15,marginTop:15}}>
    <DeliveryFilter data={filter} />
</div>

}



{
    <div style={{width:'100%',display:'flex',justifyContent:'center',alignItems:'center',marginBottom:15}}>
        <DeliveryInspiration data={data}  title='Inspiration for your first order' />
    </div>
             }

  { <div style={{width:'100%',display:'flex',justifyContent:'center',alignItems:'center'}}>
        <DeliveryTopBrands data={restaurantList}  />
    </div>
}

{ 
 <div style={{marginLeft:matches?0:175}}>
    <RestaurantComponent  data={restaurantData}/>
    </div>

}   
    </div>)

}