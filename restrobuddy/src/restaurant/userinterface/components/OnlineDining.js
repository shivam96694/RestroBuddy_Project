import { useNavigate } from "react-router-dom"
import OnlineDiningImage from "./OnlineDiningImage"
export default function OnlineDining({data})
{  
    var navigate=useNavigate()
    
    const showList=()=>
{  return data.map((item)=>{
    return(<OnlineDiningImage item={item}/> )
})
}
   

    return(<div style={{width:'100%',display:'flex',justifyContent:'center'}}>
   {showList()}
    </div>)
}