import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import CloseIcon from '@mui/icons-material/Close';
import google from '../../../assets/google.png';
import gmail from '../../../assets/gmail.png';
import { useState } from "react";
import { DialogContent,Dialog,DialogActions, Button, TextField } from "@mui/material"
import { useDispatch } from 'react-redux';
import { postData,generateOtp } from '../../../services/FetchNodeServices';

const countries = [
  { code: 'US', label: 'United States', phone: '1' },
  { code: 'IN', label: 'India', phone: '91' },
  { code: 'GB', label: 'United Kingdom', phone: '44' },
];


export default function Login({loginOpen,setLoginOpen,setOtpOpen,otpOpen,setOtpValue,otpValue,setUserData,userData,setStatusScreen,statusScreen}) {
   
  const [mobileno,setMobileno]=useState('')

  var dispatch=useDispatch()

    const handleOpenOtp =async() => {
        var res=await postData('userinterface/search_user_mobileno',{mobileno})
          if(res.status)
          { 
         
      var otp=generateOtp()
      alert(otp)
      setOtpValue(otp)
      setOtpOpen(true)
      setLoginOpen(false);
      setUserData(res.data)
      setStatusScreen('Login')
          } 
          else
          {
            alert('Mobile number not exist')
          }
       };
 
      const handleCloseDialog=()=>{
          setLoginOpen(false)
      }

  return (
    
         <Dialog open={loginOpen}  maxWidth='sm'   PaperProps={{ sx: { borderRadius: "10px",  width: "500px",maxWidth: "90vw"  } }} >
             <DialogContent style={{display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column'}}>
<div style={{width:'95%',display:'flex',justifyContent:'center',alignItems:'center',gap:20}}>

<div style={{marginRight:'auto',fontSize:'2rem',lineHeight:'4rem',margin:'1.5rem 0px',fontWeight:520,color:' rgb(79, 79, 79)',fontFamily:'Okra, Helvetica, sans-serif' }}>
Login
</div >

<div  style={{cursor:'pointer',marginLeft:'auto'}} >
    
<CloseIcon onClick={handleCloseDialog}  />
</div>


</div>


        <div style={{ width: "95%", display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
          <div style={{ width: '100%', marginBottom: 20, display: 'flex', alignItems: 'center', border: "0.5px solid #dcdcdc", borderRadius: 5,height:50 }}>
            
              
              <Select
               defaultValue="IN"
               style={{ 
                border: "none",
                '& .MuiOutlinedInput-notchedOutline': {
                  border: 'none',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  border: 'none',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  border: 'none',
                },
              }}
              sx={{
                '& fieldset': {
                  border: 'none',
                },
              }}
              >
                {countries.map((country) => (
                  <MenuItem key={country.code} value={country.code} >
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <img
                        loading="lazy"
                        width={20}
                        height={14}
                        src={`https://flagcdn.com/w20/${country.code.toLowerCase()}.png`}
                        srcSet={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png 2x`}
                        alt={`Flag of ${country.label}`}
                        style={{ marginRight: 8 }}
                      />
                      +{country.phone}
                    </div>
                  </MenuItem>
                ))}
              </Select>
            <div style={{ width: 0, height: 24, border: "0.5px solid #dcdcdc", margin: "1px 10px 1px 10px" }}></div>
            <input onChange={(e)=>setMobileno(e.target.value)} type="text" placeholder="Phone" style={{ flex: 1, border: "none", outline: "none", fontSize: 17, color: "grey" }} />
          </div>
          <Button onClick={handleOpenOtp} variant="contained" sx={{ backgroundColor: "red", color: "#fff", height: 45, width: '100%',marginBottom:2 }}>
            Send One Time Password
          </Button>
          
          <div style={{width:'104%',display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'coloum'}}>
                                <div style={{ width: "52%", height: 0, border: "0.1px solid #dcdcdc", margin: "10px 1px 5px 10px",marginRight:'auto' }}></div>
                                <div style={{display:'flex',alignItems:'center',justifyContent:'center',fontSize:17,color:'grey'}}>or</div>
                                <div style={{ width: "52%", height: 0, border: "0.1px solid #dcdcdc", margin: "10px 5px 5px 1px",marginLeft:'auto' }}></div>

                                
</div>

        </div>

<div style={{width:'95%',display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column'}}>
<Button variant="contained" sx={{ backgroundColor: "white", color: "#000", height: 45, width: '100%',margin:3,fontSize:13,textTransform:'none',fontWeight:530 }}>
        <img src={gmail} style={{width:'3%',marginRight:10}} />   Continue with Email
          </Button>
 <Button variant="contained" sx={{ backgroundColor: "white", color: "#000", height: 45, width: '100%',fontSize:13,textTransform:'none',fontWeight:530 ,marginBottom:5}}>
 <img src={google} style={{width:'3%',marginRight:10}} />     Sign in With Google
          </Button>

                      <div style={{ width: "100%", height: 0, border: "0.1px solid #dcdcdc", margin: "10px 10px 10px 10px" }}></div>

                    <div style={{width:'90%',display:'flex',alignItems:'center',justifyContent:'flex-start',marginRight:'auto' }}>
                    
                    <div style={{color:'rgb(54, 54, 54)'}}>
                    New to Zomato?
                    </div>

                    <div style={{color:'red',cursor:'pointer',marginLeft:10}}>
                     Create Account
                    </div>

                    </div>

</div>
  </DialogContent>
    </Dialog>

  );
}



