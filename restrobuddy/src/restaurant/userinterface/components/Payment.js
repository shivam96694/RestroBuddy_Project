import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import circle from '../../../assets/circle2.jpg'
import Offer from '../../../assets/offericon.avif'
import upi from '../../../assets/upi.avif'
import { Button } from '@mui/material';
import wallet from '../../../assets/Wallet.avif'
import pullex from '../../../assets/pluxee.avif'
import netbanking from '../../../assets/Net_banking.avif'
import cod from '../../../assets/COD.avif'
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
export default function Payment(){
    return (<div style={{width:'100%',height:'100vh',display:'flex',justifyContent:'center',alignContent:'center' }}>
<div style={{width:'60%',height:'50%',display:'flex',justifyContent:'flex-start',alignContent:'center',background:'#fff',flexDirection:'column',marginTop:30 }}>

<div style={{width:'100%',display:'flex',height:'20%',alignItems:'center',borderBottom: '1px solid #dcdcdc', borderColor:'divider'}}>
<KeyboardBackspaceIcon />
<div style={{margin:10}}>
   <div style={{fontFamily:'Gilroy, arial, Helvetica Neue, sans-serif',fontsize:'16px',fontWeight:600}}>Payment Options</div> 
      <div style={{display:'flex'}}>
        <div style={{fontSize:13,color:'rgba(2, 6, 12, 0.6)',fontWeight:500}}>1 item • Total: ₹546 </div>
        <div style={{fontSize:13,color:'rgb(27, 166, 114)',fontWeight:600}}>• Savings of ₹55</div>
        </div>  
    </div>
</div>

  <div style={{display:'flex',margin:10}} >
   <div style={{marginTop:5}}> <img src={circle} style={{width:40,height:40}}/></div>
   <div>
    <div style={{display:'flex'}}>
<div style={{color:'#000',fontSize:16,fontWeight:500,marginBottom:5}}>Burger King</div>
<div style={{color:'gray',fontSize:16,fontWeight:500}}>|
Delivery in: 50 mins</div>
    </div>
    <div style={{display:'flex'}} >
        <div style={{color:'#000',fontSize:16,fontWeight:500}}>
Home
</div>
<div style={{color:'gray',fontSize:16,fontWeight:500}}>
|
12, 15, 68, Nehru Colony, Mayur Nagar, Thatipur, Gwalior, Madhya Pradesh 474011, India</div>
    </div>
    </div>
    </div> 

    <div style={{display:'flex',background:' rgb(240, 240, 245)',flexDirection:'column'}}>

        <div style={{background:' rgb(221, 251, 239)',display:'flex',alignItems:'center',width:'100%',height:'40px',borderBottomLeftRadius:10,borderBottomRightRadius:20}}>

            <img src={Offer} style={{width:30,height:30}} />
            <div style={{color:'rgb(27, 166, 114)',fontWeight:600,fontSize:15,marginLeft:'8px',display:'flex',alignItems:'center'}}>
save <span style={{fontWeight:700,marginLeft:5,marginRight:5}}>upto ₹109 </span>more with payment offer
<span  ><NavigateNextIcon style={{marginLeft:500,marginTop:7}} /> </span>
            </div>
            
        </div>

<div style={{display:'flex',marginLeft:20,marginTop:20,flexDirection:'column'}}>
      <div style={{display:'flex',alignItems:'center'}}>
            <img src={upi} style={{width:40,height:20,marginLeft:10}} />
            <div style={{marginLeft:10,color:' rgba(2, 6, 12, 0.75)',fontSize:16,fontWeight:700}}>Pay by any UPI App</div>
</div>
<div style={{background:'#fff',width:'80%',margin:10,borderRadius:15}}>
 
 <div style={{margin:10,display:'flex',alignItems:'center'}}>
 <Button variant='outlined' style={{borderRadius:10,height:30,color:'rgb(255,82,0)',borderColor:'#dcdcdc'}}>
        +
    </Button>
 
   <div style={{marginLeft:20}}>
<div style={{fontSize:16,fontWeight:700,color:'rgb(255,82,0)',outlineColor:'rgb(255,82,0)'}}>
    Add New UPI ID
</div>
<div style={{fontSize:13,fontWeight:500,color:'rgba(2, 6, 12, 0.6)',outlineColor:'rgba(2, 6, 12, 0.6)'}}>
    You need to have a registered UPI ID
</div>
    </div>

    </div>
    
    

    </div>


</div>

<div style={{display:'flex',marginLeft:20,marginTop:20,flexDirection:'column'}}>
      <div style={{display:'flex'}}>
           
            <div style={{marginLeft:10,color:' rgba(2, 6, 12, 0.75)',fontSize:16,fontWeight:700}}>Credit  & Debit Card</div>
</div>
<div style={{background:'#fff',width:'80%',margin:10,borderRadius:15}}>
 
 <div style={{margin:10,display:'flex',alignItems:'center'}}>
 <Button variant='outlined' style={{borderRadius:10,height:30,color:'rgb(255,82,0)',borderColor:'#dcdcdc'}}>
        +
    </Button>

   <div style={{marginLeft:20}}>
<div style={{fontSize:16,fontWeight:700,color:'rgb(255,82,0)',outlineColor:'rgb(255,82,0)'}}>
    Add New Card
</div>
<div style={{fontSize:13,fontWeight:500,color:'rgba(2, 6, 12, 0.6)',outlineColor:'rgba(2, 6, 12, 0.6)'}}>
  Save and Pay via Cards.
</div>
    </div>

    </div>
    
    </div>

</div>


<div style={{display:'flex',marginLeft:20,marginTop:20,flexDirection:'column'}}>
      <div style={{display:'flex'}}>
           
            <div style={{marginLeft:10,color:' rgba(2, 6, 12, 0.75)',fontSize:16,fontWeight:700}}>More Payment Options</div>
</div>
<div style={{background:'#fff',width:'80%',margin:10,borderRadius:15}}>
 
 <div style={{margin:10,display:'flex',alignItems:'center'}}>
<img src={wallet} style={{width:30,height:30}} />

<div style={{marginLeft:20}}>
    
<div style={{fontSize:16,fontWeight:700,color:'rgba(2, 6, 12, 0.75)'}}>
    Wallets
</div>
<div style={{fontSize:13,fontWeight:500,color:'rgba(2, 6, 12, 0.6)',outlineColor:'rgba(2, 6, 12, 0.6)'}}>
  PhonePe, Amazon Pay & more
</div>


    </div>

    </div>

    <div style={{margin:10,display:'flex',alignItems:'center'}}>
<img src={pullex} style={{width:30,height:30}} />

<div style={{marginLeft:20}}>
<div style={{fontSize:16,fontWeight:700,color:'rgba(2, 6, 12, 0.75)'}}>
    Pluxee
</div>
<div style={{fontSize:13,fontWeight:500,color:'rgba(2, 6, 12, 0.6)',outlineColor:'rgba(2, 6, 12, 0.6)'}}>
 Pluxee card valid only on Food & Instamart
</div>
    </div>

    </div>

    <div style={{margin:10,display:'flex',alignItems:'center'}}>
<img src={netbanking} style={{width:30,height:30}} />

<div style={{marginLeft:20}}>
<div style={{fontSize:16,fontWeight:700,color:'rgba(2, 6, 12, 0.75)'}}>
   Netbanking
</div>
<div style={{fontSize:13,fontWeight:500,color:'rgba(2, 6, 12, 0.6)',outlineColor:'rgba(2, 6, 12, 0.6)'}}>
  Select from alist banks
</div>
    </div>

    </div>
    
    </div>

</div>




<div style={{display:'flex',marginLeft:20,marginTop:20,flexDirection:'column'}}>
      <div style={{display:'flex'}}>
           
            <div style={{marginLeft:10,color:' rgba(2, 6, 12, 0.75)',fontSize:16,fontWeight:700}}>Pay on Delivery</div>
</div>
<div style={{background:'#fff',width:'80%',margin:10,borderRadius:15}}>
 
 <div style={{margin:10,display:'flex',alignItems:'center'}}>
<img src={cod} style={{width:30,height:30}} />

<div style={{marginLeft:20}}>
<div style={{fontSize:16,fontWeight:700,color:'rgba(2, 6, 12, 0.75)'}}>
    Pay on Delivery(Case/UPI)
</div>
<div style={{fontSize:13,fontWeight:500,color:'rgba(2, 6, 12, 0.6)',outlineColor:'rgba(2, 6, 12, 0.6)'}}>
  Case on delivery is not available
</div>
    </div>

    </div>

  
    
    
    </div>

</div>





    </div>


</div>
    </div>)
}