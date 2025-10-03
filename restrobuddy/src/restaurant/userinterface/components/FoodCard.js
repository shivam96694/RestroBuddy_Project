import { TextField } from '@mui/material';
import FormControlLabel from '@mui/material/FormControlLabel';
import discount from '../../../assets/discount.png'
import { serverURL } from '../../../services/FetchNodeServices';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Checkbox from '@mui/material/Checkbox';
import PlusMinus from './screens/PlusMinus';
import { useSelector } from 'react-redux';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import FoodComponentPaymentCart from './FoodComponentPaymentCart';
export default function FoodCard({foodList,setRefresh,refresh}){
   var theme=useTheme()
        const matches = useMediaQuery(theme.breakpoints.down('sm'));
       const matches2 = useMediaQuery(theme.breakpoints.down('md'));

     const label = { inputProps: { 'aria-label': 'Checkbox demo' } };
 var total=foodList.reduce(function(total,item){
  var price
if(item?.offerprice>0)
price=(item?.price-item?.offerprice)*item?.qty
else
  price=(item?.price)*item?.qty
return total+price
 },0)

 var gst=total*5/100
 var dc=42
 var totalbill=total+gst+dc
 const showFoodList=()=>{
  return foodList?.map((item)=>{
    return <FoodComponentPaymentCart item={item} refresh={refresh} setRefresh={setRefresh} />
  })
 }

    return(<div style={{width:'100%',height:'auto',margin:20}}>
        <div style={{display:'flex'}}>
          <img src={`${serverURL}/images/${foodList[0]?.filelogo}`}  style={{width:'15%',marginTop:20}}/> 
          <div style={{marginLeft:10,marginTop:25}}>
           
            <div>
                   {foodList[0]?.restaurantname}
                </div>

                <div style={{color:'grey',marginBottom:10}}>
                 {foodList[0]?.address}
                </div>

                <div style={{width:'40%',border:'1.7px solid #000'}}>  </div>

                </div> 
        </div>

{showFoodList()}
        
        <div style={{background:'rgba(189, 180, 180, 0.24)',width:'90%',marginTop:20,display:'flex',justifyContent:'center'}}>
          “ <input type="text" placeholder="Any suggestions? We will pass it on..." style={{width:'90%',height:30,fontSize:14,color:'grey',outline:'none',border:0,background:'none'}}/> 
        </div>

        <div style={{width:'90%',display:'flex',justifyContent:'center',marginTop:20,gap:'none'}}>
          <div   style={{width:'100%',height:'auto',fontSize:14,color:'grey',border:'1px solid #000',gap:'none'}}>
              <FormControlLabel control={<Checkbox defaultChecked />} label="Opt in for No-contact Delivery" style={{marginLeft:2,color:'#000',marginBottom:0,marginTop:0,gap:'none'}} />
              <div style={{width:'70%',marginLeft:45,marginBottom:5}}>
                Unwell, or avoiding contact? Please select no-contact delivery. Partner will safely place the order outside your door (not for COD)
              </div>
          </div>
        </div>

        <div style={{width:'90%',display:'flex',justifyContent:'center',marginTop:20,alignItems:'center'}}>
          <div   style={{width:'100%',height:50,fontSize:16,color:'black',border:'1px dashed #000',gap:5,display:'flex',justifyItems:'center',alignItems:'center'}}>
              <img src={discount} style={{width:20,height:20 ,marginLeft:20}}/>
              <div style={{marginLeft:10,fontSize:15,fontWeight:'bold',color:'rgba(2, 6, 12, 0.4)'}}>
                Apply Coupon
              </div>
          </div>
        </div>
<div style={{width:'50%',marginTop:10,fontSize:12,fontWeight:'bold'}}> Bill Details</div>
<div style={{width:'100%',display:'flex',fontSize:12,}}>

<div style={{width:'90%'}}>

<div style={{marginTop:10,display:'flex',justifyContent:'center',alignItems:'center'}}>
item totals
<div style={{fontSize:13,marginLeft:'auto'}}>
  ₹{total.toFixed(2)}</div>

</div>

<div style={{marginTop:10,display:'flex',justifyContent:'center',alignItems:'center'}}>
Delivery Fee | 1.2 kms
<div style={{fontSize:13,marginLeft:'auto'}}>₹{dc.toFixed(2)}</div>

</div>



                <div style={{width:'100%',border:'0.5px solid #dcdcdc',marginBottom:10,marginTop:10}}>  </div>


<div style={{marginTop:10,display:'flex',justifyContent:'center',alignItems:'center'}}>
GST & Other Charges
<div style={{fontSize:13,marginLeft:'auto'}}>₹{gst.toFixed(2)}</div>
</div>

                <div style={{width:'100%',border:'1.2px solid #000',marginBottom:20,marginTop:20}}>  </div>


<div style={{marginTop:10,display:'flex',justifyContent:'center',alignItems:'center',fontSize:14,fontWeight:'bold'}}>
To Pay
<div style={{fontSize:13,marginLeft:'auto'}}>₹{totalbill}</div>
</div>

</div>



</div>

    </div>
    )
}