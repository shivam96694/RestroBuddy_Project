import { Button } from '@mui/material'
import addadress from '../../assets/add-location.png'
import { useState } from 'react'
import { postData } from '../../services/FetchNodeServices'
import { useSelector,useDispatch } from 'react-redux'
export default function ShowAllAddress({address}){
    const [getScale,setScale]=useState(false)
   var dispatch=useDispatch()
const handleClick=(item)=>{
   dispatch({type:'USER_ADDRESS',payload:[item]})
}
    const showAddress=()=>{
  return address.map((item)=>{

return(<div      style={{ width:'100%',height:'auto',display:'flex',background:'blue',cursor:'pointer'}} onClick={()=>handleClick(item)}>


    <div  onMouseEnter={() => setScale(true)} onMouseLeave={() => setScale(false)} style={{height:'auto',background:'#fff',paddingTop:10,paddingRight:10,paddingLeft:12,  transition: 'transform 0.3s, box-shadow 0.3s',transform: getScale ? 'scale(1.02)' : 'scale(1)',  boxShadow: getScale ? '0 8px 16px rgba(0, 0, 0, 0.2)' : '0 4px 8px rgba(0, 0, 0, 0.1)',}}>

<div style={{display:'flex',justifyContent:'flex-start',alignItems:'center',marginBottom:10}}>
    <img src={addadress}  style={{width:'7%'}}/>
    <div style={{marginLeft:10,fontWeight:700}}>
        Address
    </div>
</div>
<div  style={{display:'flex',flexDirection:'column', color:'black',fontWeight:500,width:'100%',height:'auto',borderColor: '#4cd137',   '&:hover': { borderColor: '#4cd137',backgroundColor: 'rgba(76, 209, 55, 0.04)' }}}>
    <div >{item?.fullname}</div>
    <div >{item?.addressone},{item?.addresstwo},</div>
    
    <div >{item?.city},{item?.state}</div>
    <div >{item?.pincode}</div>
</div>
    </div>

</div>)   
  })
}



 return(<div style={{display:'flex'}}>
   {showAddress()}
 </div>)    
}