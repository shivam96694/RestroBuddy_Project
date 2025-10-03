import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

export default function ExploreComponent ({data,title})
{ var theme=useTheme()
    const matches = useMediaQuery(theme.breakpoints.down('sm'));

var heading=Object.keys(data)

const subList=(item,index)=>{
    return data[item].map((items)=>{
   return (<span style={{display:'flex',width:'auto'}}>
    {index<=1?<div style={{display:'flex',flexDirection:'row',alignItems:'center',justifyContent:'center'}}><span style={{fontSize:matches?10:16,fontWeight:300,color:'grey'}}>{items} near me</span><span style={{fontSize:22,marginRight:5,marginLeft:5,paddingBottom:10}}>.</span></div>:<span style={{marginRight:15,fontSize:16,fontSize:16,fontWeight:300,color:'grey'}}>{items}</span>}
    </span>)
})
}

const listExplore=()=>{
    return heading.map((item,index)=>{
        return( <div style={{marginBottom:20}}> 
              <Accordion>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
             
            >
              <div style={{fontSize:20,fontFamily:'Open sans',fontWeight:360}}>{item}</div>
            </AccordionSummary>
            <AccordionDetails style={{display:'flex',}}>
              {subList(item,index)}
                </AccordionDetails>
          </Accordion>
          </div>)

    })
}

return(
    <div style={{width:matches?'95%':'72%',display:'flex',justifyContent:'center',flexDirection:'column',marginTop:25 }}>

<div style={{fontSize:28,fontWeight:550,marginBottom:15}}>
{title}
</div>

 {listExplore()}    
    </div>
)

}