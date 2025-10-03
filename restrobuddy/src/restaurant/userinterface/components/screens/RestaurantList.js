import ads from '../../../../assets/imagead.avif'
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import filter2 from '../../../../assets/icons8-filter-30.png'
import RestaurantFilter from './RestaurantFilter'
import RestaurantComponent  from './RestaurantComponent'
import { useEffect,useState } from 'react'
import { postData } from '../../../../services/FetchNodeServices'
import CollectionCards from '../CollectionCards';
export default function RestaurantList({city})
{  var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));

     const [restaurantData,setRestaurantData]=useState([])
    const fetchAllRestaurnat=async()=>{
        var res=await postData('userinterface/user_fetch_ambience_by_city',{cityid:city?.cityid})
        if(res.status)
        {setRestaurantData(res.data)}
        else
        {alert ('Unable to fetch restaurant details')}

    }
    
     useEffect(function(){
fetchAllRestaurnat()
    },[])
  

var filter =[
    {filterid:1,filtername:'Filters',logo:filter2},
    {filterid:1,filtername:'Offers'},
    {filterid:1,filtername:'Rating: 4.5+'},
    {filterid:1,filtername:'Pet Friendly'},
    {filterid:1,filtername:'Outdoor Seating'},
    {filterid:1,filtername:'Serves Alcohol'},
    {filterid:1,filtername:'Open Now'},

]

var cards=[
    {id:1, name:'Insta-worthy Spots',logo:'res6.jpeg',places:'30 Places'},
    {id:2, name:'Top Trending Spots',logo:'re2.jpeg',places:'30 Places'},
    {id:3, name:'Newly Opened Places',logo:'res2.jpg',places:'28 Places'},
    {id:4, name:'Secret Speakeasy Bars',logo:'res3.jpg',places:'12 Places'},
    {id:5, name:"Romantic Dining Places",logo:'res4.jpg',places:'43 Places'},
    { id:6, name:'places with Mango Menus',logo:'res5.jpeg',places:'19 Places'},
    { id:7, name:'Best Matcha Spots in Town',logo:'res1.jpg',places:'18 Places'},
    { id:8, name:'Refreshing Summer Sips',logo:'res7.jpeg',places:'12 Places'},
    

]

    return (<div>


 <div style={{marginBottom:40}}>
    <CollectionCards data={cards} />
    </div>



{  
 <div style={{marginBottom:matches?10:40}}>
    <RestaurantFilter data={filter} />
    </div>

}    

{
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',marginBottom:matches?5:30}}>
        <img src={ads} style={{objectFit:'contain',width:matches?'90%':'75%',height:matches?'100%':''}} />
        </div>
}

{ 
 <div style={{marginLeft:matches?0:175}}>
    <RestaurantComponent  data={restaurantData}/>
    </div>

}        
  </div>)
}