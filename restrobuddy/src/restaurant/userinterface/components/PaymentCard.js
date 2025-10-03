import { useSelector } from 'react-redux'
import payment from '../../../assets/payment.jpeg'
import { Button } from '@mui/material'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { serverURL } from '../../../services/FetchNodeServices'
export default function PaymentCard (){
  var useraddress=useSelector((state)=>state.useraddress)
    var keys=Object.keys(useraddress)
      var food=useSelector((state)=>state.cart)
  var foodList=Object.values(food)
  var dispatch=useDispatch()
  var navigate=useNavigate()
  var total=foodList.reduce(function(total,item){

      var price
      if(item?.offerprice>0)
        price=(item?.price-item?.offerprice)*item?.qty
        else
        price=item?.price*item?.qty 
       return total+price
     },0) 
     var gst=total*5/100
     var dc=42
     var nettotal=total+gst+dc

 const handlePayment = async () => {
    const options = {
      key: "rzp_test_GQ6XaPC6gMPNwH",
      amount: nettotal*100,
      currency: "INR",
      name: "RestroBuddy",
      description: "Test Transaction",
      image: `${serverURL}/images/footer.jpg`,

      handler: async (res) => {
        console.log(res);
        dispatch({type:'CLEAR_CART'}) 
        navigate("/");
      },
      prefill: {
        name: useraddress?.fullname,
        email:useraddress?.emailid ,
        contact: useraddress?.mobileno,
      },
      notes: {
        address: "Razorpay Corporate Office",
      },
      theme: {
        color: "#3399cc",
      },
    };

    var rzp1 = new window.Razorpay(options);
    await rzp1.open();
  };
  useEffect(function () {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

 



    return(
        <div style={{position:'relative'}}>
        <div style={{width:'100%',height:'auto',display:'flex',justifyContent:'center',alignItems:'center',background:'#fff',padding:'35px 40px 39px'}}>
    <img src={payment} style={{width:40,position:'absolute',right:'98.9%',top:'35%',boxShadow:'2px 2px 2px 0px #dcdcdc'}} />

<div style={{width:'100%',display:'flex',flexDirection:'column'}}>

<div style={{fontSize:18,fontWeight:700,width:'60%',color:'grey'}}>    
Payment
</div>
<div>
    {keys.length!=0?<Button onClick={()=>handlePayment()}>Make Payment</Button>:<></>}
</div>
</div>
    




        </div>
        </div>
   )
}