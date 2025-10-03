import { Button } from '@mui/material'
import addadress from '../../../assets/add-location.png'
import Address from './Address'
import { useState } from 'react'
export default function AddAddress({openAddress,setOpenAddress}){
    const [getScale,setScale]=useState(false)

    const handleOpen=()=>{
        setOpenAddress(true)
    }

return(<div      style={{ width:'100%',height:'auto',display:'flex',background:'red'}}>


    <div  onMouseEnter={() => setScale(true)} onMouseLeave={() => setScale(false)} style={{height:'60%',background:'white',padding:10,  transition: 'transform 0.3s, box-shadow 0.3s',transform: getScale ? 'scale(1.02)' : 'scale(1)',  boxShadow: getScale ? '0 8px 16px rgba(0, 0, 0, 0.2)' : '0 4px 8px rgba(0, 0, 0, 0.1)',}}>

<div style={{display:'flex',justifyContent:'flex-start',alignItems:'center',marginBottom:20}}>
    <img src={addadress}  style={{width:'10%'}}/>
    <div style={{marginLeft:10,fontWeight:700,width:'80%'}}>
        Add New Address
    </div>
</div>
<Button onClick={handleOpen}  variant='outlined'  style={{color:'#4cd137',fontWeight:800,marginLeft:20,width:'80%',height:'40%',borderColor: '#4cd137',   '&:hover': { borderColor: '#4cd137',backgroundColor: 'rgba(76, 209, 55, 0.04)' }}}>
    Add New 
</Button>

   <Address  openAddress={openAddress} setOpenAddress={setOpenAddress} />

    </div>

</div>)   
}