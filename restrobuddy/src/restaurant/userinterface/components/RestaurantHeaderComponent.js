import RestaurantSearchBarComponent from './RestaurantSearchBarComponent'
import { useTheme } from '@mui/material/styles';
import { useSelector } from 'react-redux';
import useMediaQuery from '@mui/material/useMediaQuery';
import Login from '../../userinterface/components/Login';
import SignUp from '../../userinterface/components/SignUp';
import Otp from '../../userinterface/components/Otp';

import { useState } from 'react'

export default function RestaurantHeaderComponent({screen}){
    var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('md'));
      const [loginOpen,setLoginOpen]=useState(false)
      const [signUpOpen,setSignUpOpen]=useState(false)
          const [otpOpen,setOtpOpen]=useState(false)
    const [otpValue,setOtpValue]=useState('')
    const [userData,setUserData]=useState({})
            const [statusScreen,setStatusScreen]=useState('')

 var user=useSelector((state)=>state.user)

return(<div style={{position:'relative',width:'100%'}}>

<div style={{position:'absolute',left:'11%',top:10,fontSize:'18px',fontWeight:1000}}>
    RestroBuddy
{  //  <img src={logo_r} style={{objectFit:'contain',width:'35%'}} />
}    </div>
{screen=='ViewCards'?<></>:matches?<div></div>:
<div style={{position:'absolute',left:'21.5%',top:'1%',width:'auto'}}>
    <RestaurantSearchBarComponent />
</div>
}

{!user?.username ? (
  <>
    <div onClick={()=>setLoginOpen(true)}  style={{position:'absolute',left:matches?'55%':'74%',marginTop:14,fontFamily:'sans-serif',fontSize:18,cursor:'pointer'}}>
      Log in
    </div>
    <div onClick={()=>setSignUpOpen(true)} style={{position:'absolute',left:matches?'70%':'80%',marginTop:14,fontFamily:'sans-serif',fontSize:18,cursor:'pointer'}}>
      Sign up
    </div>
  </>
) : (
  <div style={{position:'absolute',left:matches?'70%':'80%',marginTop:14,color:'#828282',fontFamily:'sans-serif',fontSize:18,cursor:'pointer'}}>
    {user.username}
  </div>
)}

{/* {user==undefined?
    <>
<div style={{position:'absolute',left:matches?'55%':'74%',marginTop:14,color:'red',fontFamily:'sans-serif',fontSize:18,cursor:'pointer'}}>
Log in
    </div>

    <div style={{position:'absolute',left:matches?'70%':'80%',marginTop:14,color:'#828282',fontFamily:'sans-serif',fontSize:18,cursor:'pointer'}}>
        Sign up
    </div></>:
    <div style={{position:'absolute',left:matches?'70%':'80%',marginTop:14,color:'#828282',fontFamily:'sans-serif',fontSize:18,cursor:'pointer'}}>
       {user?.username}
    </div>
} */}


   <div style={{display:'flex',width:'100%',justifyContent:'center'}}>
{ screen=='ViewCards'?<></>:   matches?<div style={{position:'absolute',left:'7.5%',top:60,width:'80%',marginBottom:50,display:'flex',justifyContent:'center'}}>
    <RestaurantSearchBarComponent />
</div>:<div></div>
}   </div>


 <Login otpValue={otpValue}  setOtpValue={setOtpValue} otpOpen={otpOpen} setOtpOpen={setOtpOpen} loginOpen={loginOpen} setLoginOpen={setLoginOpen} userData={userData} setUserData={setUserData} setStatusScreen={setStatusScreen} statusScreen={statusScreen}  />
        <SignUp otpValue={otpValue}  setOtpValue={setOtpValue} otpOpen={otpOpen} setOtpOpen={setOtpOpen} signUpOpen={signUpOpen} setSignUpOpen={setSignUpOpen} userData={userData} setUserData={setUserData}  setStatusScreen={setStatusScreen} statusScreen={statusScreen}   />
        <Otp otpOpen={otpOpen} setOtpOpen={setOtpOpen} otpValue={otpValue}  setOtpValue={setOtpValue} userData={userData} setUserData={setUserData}  />

</div>)


}