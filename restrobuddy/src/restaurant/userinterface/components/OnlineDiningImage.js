import { Paper } from "@mui/material"
import { useNavigate } from "react-router-dom"
import {serverURL} from "../../../services/FetchNodeServices"
import { useState } from "react"
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
export default function OnlineDiningImage({item}){
    const [getScale,setScale]=useState('scale(1)')
      var navigate=useNavigate()
    var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('md'));

   

            return(<Paper  onClick={()=>navigate(item.url)}  onMouseLeave={()=>setScale('scale(1)')} onMouseOver={()=>setScale("scale(1.05)")} style={{cursor:'pointer',transition:'0.5s ease',transform:getScale,width:matches?'40%':"35%",height:matches?120:240,display:"flex",flexDirection:'column',borderRadius:20,margin:20}}>
            <div>
                <img src={`${serverURL}/images/${item.image}`} style={{width:'100%',objectFit:'cover',height:matches?70:155,borderTopRightRadius:20,borderTopLeftRadius:20}} />
            </div>
            <div style={{marginTop:matches?0:8,marginLeft:matches?7:20,fontWeight:700,fontSize:matches?12:22}}>
            {item.title}
            </div>
            <div style={{marginTop:matches?2:8,marginLeft:matches?7:20,fontWeight:matches?500:300,fontSize:matches?9:18,color:'grey'}}>
        {item.description}
            </div>
            </Paper>)
      
        }
