import { DialogContent,Dialog,DialogActions, Button, TextField } from "@mui/material"
import Checkbox from '@mui/material/Checkbox';
import { useState } from "react";
import { useDispatch } from 'react-redux';
import { generateOtp,postData } from "../../../services/FetchNodeServices";
import CloseIcon from '@mui/icons-material/Close';
import google from '../../../assets/google.png'
export default function SignUp({signUpOpen,setSignUpOpen,setOtpOpen,otpOpen,setOtpValue,otpValue,userData,setUserData,setStatusScreen,statusScreen}){
     const [checked,setChecked]=useState('')
  const [mobileno,setMobileno]=useState('')
   const [email_id,setEmail_id]=useState('')
  const [userName,setUserName]=useState('')

    const handleOpenOtp =async() => {
        var res=await postData('userinterface/search_user',{email_id,mobileno})
          if(res.status)
          { 
            alert('Emailid/Mobile Number Already Registered...')
          }
          else
          {
     
      var otp=generateOtp()
      alert(otp)
      setOtpValue(otp)
      setOtpOpen(true)
      setSignUpOpen(false);
            setStatusScreen('SignUp')
      setUserData({mobileno,email_id,username:userName})
          } 
       };

      var dispatch=useDispatch()

   
     const handleCloseDialog=()=>{
        setSignUpOpen(false)
    }
 const handleChange = (event) => {
    setChecked(event.target.checked);
  };
return (
    <Dialog open={signUpOpen}  maxWidth='sm' PaperProps={{ sx: { borderRadius: "10px",  width: "500px",maxWidth: "90vw" } }} >
        <DialogContent style={{display:'flex',justifyContent:'center',alignItems:'center'}}>

 <div style={{display:'flex',flexDirection:'column',borderRadius:10,height:'auto'}} >

<div style={{display:'flex',alignItems:'center'}}>
 
<div style={{fontSize:'2rem',lineHeight:'4rem',margin:'0rem 0px',fontWeight:520,color:' rgb(79, 79, 79)',fontFamily:'Okra, Helvetica, sans-serif' }}>
Signup
</div >

<div  style={{marginLeft:'auto',cursor:'pointer'}} >
<CloseIcon onClick={handleCloseDialog} />
</div>

</div>


<div  >

<div style={{marginBottom:20}}>
    <TextField onChange={(e)=>setUserName(e.target.value)} fullWidth label='Full Name' />
</div>

<div style={{marginTop:20,marginBottom:20}}>
    <TextField onChange={(e)=>setEmail_id(e.target.value)} fullWidth label='Email' type='email' />
</div>

<div style={{marginTop:20,marginBottom:20}}>
    <TextField onChange={(e)=>setMobileno(e.target.value)} fullWidth label='Phone Number' type='text' />
</div>

<div style={{display:'flex',justifyContent:'flex-start',alignItems:'center',marginBottom:20}}>

  <Checkbox checked={checked} onChange={handleChange} style={{color:'red'}}/>  

  <span  >
    I agree to RestroBuddy{' '}
    <span style={{color: 'red',cursor:'pointer'}} >Terms of Service,</span>{' '}
    <span style={{color: 'red',cursor:'pointer'}}>Privacy Policy</span>{' '}
    and{' '}
    <span style={{color: 'red',cursor:'pointer'}}>Content Policies</span>
  </span>

</div>
 
 <Button onClick={handleOpenOtp} fullWidth variant="contained" sx={{ backgroundColor: "red", color: "#fff",height:45,marginBottom:3 }}>
           Create account
          </Button>

            <div style={{width:'100%',display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'coloum',marginBottom:20}}>
                                <div style={{ width: "47%", height: 0, border: "0.1px solid #dcdcdc", margin: "10px 1px 5px 10px",marginRight:'auto' }}></div>
                                <div style={{display:'flex',alignItems:'center',justifyContent:'center',fontSize:19,color:'grey'}}>or</div>
                                <div style={{ width: "45%", height: 0, border: "0.1px solid #dcdcdc", margin: "10px 5px 5px 1px",marginLeft:'auto' }}></div>                             
</div>

 <Button variant="contained" sx={{ backgroundColor: "white", color: "#000", height: 45, width: '100%',fontSize:14,textTransform:'none',fontWeight:530 ,marginBottom:2}}>
 <img src={google} style={{width:'4%',marginRight:10}} />     Sign in With Google
          </Button>

            <div style={{ width: "100%", height: 0, border: "0.1px solid #dcdcdc", margin: "10px 10px 10px 10px" }}></div>

                    <div style={{width:'100%',display:'flex',alignItems:'center',justifyContent:'flex-start',marginRight:'auto' }}>
                    
                    <div style={{color:'rgb(54, 54, 54)',fontSize:18}}>
                    Already have an account?
                    </div>

                    <div style={{color:'red',cursor:'pointer',marginLeft:10,fontSize:18}}>
                     Login
                    </div>

                    </div>

</div>



 </div> 
        </DialogContent>
    </Dialog>
)
}

