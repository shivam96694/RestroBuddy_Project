import  Tab from "@mui/material/Tab";
import  Tabs from "@mui/material/Tabs";
import { postData,serverURL } from "../../../services/FetchNodeServices";
import { useState,useEffect } from "react";
import OrderOnline from "./screens/OrderOnline";
import PhotosTab from "./PhotosTab";
import img1 from "../../../assets/img1.avif"
import img2 from "../../../assets/img2.avif"
import img3 from "../../../assets/img3.avif"
import img4 from "../../../assets/img4.avif"
import img5 from "../../../assets/img5.avif"
import img6 from "../../../assets/img6.avif"
import img7 from "../../../assets/img7.avif"
import img8 from "../../../assets/img8.avif"
import img9 from "../../../assets/img9.avif"
import img10 from "../../../assets/img10.avif"
import Snackbar from '@mui/material/Snackbar';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import OrderOnlineFood from "./OrderOnlineFood";
export default function MenuTab({rest}){
  var theme=useTheme()
        const matches = useMediaQuery(theme.breakpoints.down('sm'));
    
       const [categoryId,setCategoryId]=useState('')

     const [categoryList,setCategoryList]=useState([])
   

 const [foodList,setFoodList]=useState([])

    const [cartOpen, setCartOpen] = useState(false);
    const [refresh,setRefresh]=useState(false)
  

 const fetchAllFood=async()=>{
         var res=await postData('userinterface/fetch_all_food_by_category',{restaurantid:rest?.restaurantid,categoryid:categoryId})
         
         if(res.status)
         {setFoodList(res.data)}
         else
         {alert ('Unable to fetch restaurant details')}
 
     }

        useEffect(function(){
 fetchAllFood()
     },[categoryId])


     
     
     const fetchAllCategory=async()=>{
         var res=await postData('userinterface/fetch_category_count',{restaurantid:rest?.restaurantid})
         
         if(res.status)
         {setCategoryList(res.data)
          //for showing first category
          setCategoryId(res?.data[0]?.categoryid)

         }
         else
         {alert ('Unable to fetch restaurant details')}
 
     }
     
      useEffect(function(){
 fetchAllCategory()
     },[])

 

      console.log(categoryList)

   var buttons=[
      {id:1,name:'All',Qnty:'15'},
      {id:2,name:'Food',Qnty:'12'},,
      {id:3,name:'Ambience',Qnty:'3'},
    ] 

    var images=[
      {id:1,name:img1},
      {id:2,name:img2},
      {id:3,name:img3},
      {id:4,name:img4},
      {id:5,name:img5},
      {id:6,name:img6},
      {id:7,name:img7},
      {id:8,name:img8},
      {id:9,name:img9},
      {id:10,name:img10},
    ]


 const [value, setValue] =useState(1);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const tabBar=()=>{
        return(
<div style={{width:matches?'100%':'100%',display:'flex',justifyContent:'center',marginTop:10}}>
<div style={{width:matches?'85%':'78%'}}>
    <Tabs
  value={value}
  onChange={handleChange}
  variant={matches ? 'scrollable' : 'standard'}
  scrollButtons={matches ? 'auto' : false} 
  TabIndicatorProps={{
    style:{background:'red', height: '2px',bottom:'0px' }
     
  }}
   sx={{minHeight:'60px',borderBottom: '2px solid', borderColor:'divider'}} 
>
  <Tab  iconPosition="start" label="Overview" style={{color:value==0?'rgb(239, 79, 95)':'#696969', textTransform: 'none',fontSize:'1.2rem',fontWeight:400,marginLeft:15}} />
  <Tab iconPosition="start" label="Order Online" style={{color:value==1?'rgb(239, 79, 95)':'#696969', textTransform: 'none',fontSize:'1.2rem',fontWeight:400,marginLeft:15}}  />
  <Tab  iconPosition="start"  label="Reviews" style={{color:value==2?'rgb(239, 79, 95)':'#696969', textTransform: 'none',fontSize:'1.2rem',fontWeight:400,marginLeft:15}}  />
    <Tab iconPosition="start" label="Photos" style={{color:value==3?'rgb(239, 79, 95)':'#696969', textTransform: 'none',fontSize:'1.2rem',fontWeight:400,marginLeft:15}}  />
  <Tab  iconPosition="start"    label="Menu" style={{color:value==4?'rgb(239, 79, 95)':'#696969', textTransform: 'none',fontSize:'1.2rem',fontWeight:400,marginLeft:15}}  />
</Tabs>
    </div>
    </div>)
    }

    return(<div>

{tabBar()}
<div>
  {value==1?  ( <div style={{display:'flex',marginTop:15,justifyContent:'center'}}>
    <div style={{}}> <OrderOnline refresh={refresh} setRefresh={setRefresh} data={categoryList} categoryId={categoryId} setCategoryId={setCategoryId}  /></div> 
    <div style={{width:'60%',marginLeft:20}}><OrderOnlineFood refresh={refresh} setRefresh={setRefresh} cartOpen={cartOpen} setCartOpen={setCartOpen}  data={foodList} /></div> 
  </div>
  )
  :value==3?<PhotosTab data={buttons} data2={images}/>:<></>}
</div>


    </div>

    )
}