import { serverURL } from '../../../services/FetchNodeServices'
import account from '../../../assets/account.jpeg'
import { useState } from 'react'
import Login from '../../userinterface/components/Login'
import SignUp from '../../userinterface/components/SignUp'
import Otp from '../../userinterface/components/Otp'
import { SetMealSharp } from '@mui/icons-material'
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function Account (){
      var theme=useTheme()
            const matches = useMediaQuery(theme.breakpoints.down('md'));
        
  const [loginOpen,setLoginOpen]=useState(false)
  const [signUpOpen,setSignUpOpen]=useState(false)
    const [otpOpen,setOtpOpen]=useState(false)
    const [otpValue,setOtpValue]=useState('')
    const [userData,setUserData]=useState({})
        const [statusScreen,setStatusScreen]=useState('')

    return(
        <div style={{position:'relative'}}>
        <div style={{width:'100%',height:'auto',display:'flex',justifyContent:'center',alignItems:'center',background:'#fff',padding:'25px 40px 39px'}}>
    <img src={account} style={{width:40,position:'absolute',right:'98.9%',top:'18%',boxShadow:'2px 2px 2px 0px #fff'}} />

<div style={{width:'100%',display:'flex',flexDirection:'column'}}>

<div style={{fontSize:18,fontWeight:700,width:'60%'}}>    
Account
</div>
<div style={{fontSize:16,fontWeight:500,color:'grey',width:'100%'}}>
To place your order now, log in to your existing account or sign up.
</div>


<div style={{display:'flex',marginTop:30,width:matches?'90%':'60%',justifyContent:'space-between'}}>
    <div >
    <button  onClick={()=>setLoginOpen(true)} variant='outlined' style={{width:matches?'100%':'150%',height:matches?'80%':'100%',textTransform:'none',display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column',padding:8,background:'#fff',border:'1px solid #1ba672',cursor:'pointer',marginRight:10}}>
        
           <div style={{color:'#1ba672'}}>Have an account?</div> 
           <div style={{color:'#1ba672',fontWeight:'bold',fontSize:'2vh'}}>LOG IN</div> 
        
    </button>
</div>

<div >
    <button onClick={()=>setSignUpOpen(true)}  variant='outlined' style={{width:matches?'100%':'150%',height:matches?'80%':'100%',textTransform:'none',display:'flex',justifyContent:'center',alignItems:'center',flexDirection:'column',padding:8,background:'#1ba672',border:'1px solid #1ba672',color:'#fff',cursor:'pointer',marginLeft:10}} >
       
           <div>New to RestroBuddy?</div> 
           <div style={{fontWeight:'bold',fontSize:'2vh'}}>SIGN UP</div> 
       
    </button>
</div>
</div>

</div>
<div style={{width:'25%'}}>
        <img src={`${serverURL}/images/viewimg.avif`} style={{width:matches?'100%':'100%'}} />
</div>




        </div>
        <Login otpValue={otpValue}  setOtpValue={setOtpValue} otpOpen={otpOpen} setOtpOpen={setOtpOpen} loginOpen={loginOpen} setLoginOpen={setLoginOpen} userData={userData} setUserData={setUserData} setStatusScreen={setStatusScreen} statusScreen={statusScreen}  />
        <SignUp otpValue={otpValue}  setOtpValue={setOtpValue} otpOpen={otpOpen} setOtpOpen={setOtpOpen} signUpOpen={signUpOpen} setSignUpOpen={setSignUpOpen} userData={userData} setUserData={setUserData}  setStatusScreen={setStatusScreen} statusScreen={statusScreen}   />
        <Otp otpOpen={otpOpen} setOtpOpen={setOtpOpen} otpValue={otpValue}  setOtpValue={setOtpValue} userData={userData} setUserData={setUserData}  />
        </div>
   )
}