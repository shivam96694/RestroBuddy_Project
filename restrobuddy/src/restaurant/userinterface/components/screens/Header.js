import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import Login from '../Login';
import SignUp from '../SignUp';
import Otp from '../Otp';

export default function Header()
{ var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('md'));
  const [loginOpen,setLoginOpen]=useState(false)
      const [signUpOpen,setSignUpOpen]=useState(false)
          const [otpOpen,setOtpOpen]=useState(false)
    const [otpValue,setOtpValue]=useState('')
    const [userData,setUserData]=useState({})
            const [statusScreen,setStatusScreen]=useState('')

 var user=useSelector((state)=>state.user)


    return ( <div style={{display:"flex",width:'100%',height:50,alignItems:'center'}}>
<div style={{alignItems:"center",display:"flex",width:"30%",justifyContent:'right'}}>
   <PhoneAndroidIcon style={{color:'#fff',fontSize:12,marginRight:5}} />
<div style={{color:'#fff',fontSize:12,width:'100%'}}>
Get the App
</div>
</div>

<div style={{paddingRight:'3%',color:'#fff',width:"30%",display:'flex',marginLeft:'auto'}}>

<div style={{width:'100%',display:'flex',justifyContent:'space-between'}}>
{matches?<></>:<div >Add restaurant</div>}

{!user?.username ? (
  <>
    <div onClick={()=>setLoginOpen(true)}  style={{marginRight:matches?5:0,cursor:'pointer'}}>
      Log in
    </div>
    <div onClick={()=>setSignUpOpen(true)} style={{cursor:'pointer'}}>
      Sign up
    </div>
  </>
) : (
  <div style={{marginLeft:30,fontFamily:'sans-serif',fontSize:16,cursor:'pointer'}}>
    {user.username}
  </div>
)}
</div>

</div>
 <Login otpValue={otpValue}  setOtpValue={setOtpValue} otpOpen={otpOpen} setOtpOpen={setOtpOpen} loginOpen={loginOpen} setLoginOpen={setLoginOpen} userData={userData} setUserData={setUserData} setStatusScreen={setStatusScreen} statusScreen={statusScreen}  />
        <SignUp otpValue={otpValue}  setOtpValue={setOtpValue} otpOpen={otpOpen} setOtpOpen={setOtpOpen} signUpOpen={signUpOpen} setSignUpOpen={setSignUpOpen} userData={userData} setUserData={setUserData}  setStatusScreen={setStatusScreen} statusScreen={statusScreen}   />
        <Otp otpOpen={otpOpen} setOtpOpen={setOtpOpen} otpValue={otpValue}  setOtpValue={setOtpValue} userData={userData} setUserData={setUserData}  />

    </div>

    )
}