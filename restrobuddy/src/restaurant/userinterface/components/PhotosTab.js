import { Button } from "@mui/material"
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
export default function PhotosTab({data,data2}){
 
    const imageShow=()=>{

return(  <ImageList sx={{ width: "75%",overflow:'hidden', height: 450,padding:5,marginLeft:5}} rowHeight={164} cols={5} gap={10} >
      {data2.map((item) => (
        <ImageListItem   >
          <img
            srcSet={item.name}
            src={item.name}
            loading="lazy"
             style={{  borderRadius:15,}}
          />
        </ImageListItem>
      ))}
    </ImageList>)

   

    }




    const buttonShow=()=>{
     return data.map((item)=>{
return(
 <Button variant='outlined' style={{color: 'rgb(28, 28, 28)',background: '#fff',border: '1px solid rgb(151, 146, 146)',borderRadius: 5,fontSize: 14,textTransform: 'none',boxShadow: 'none',fontWeight:100,marginLeft:30}}>
    {item.name} ({item.Qnty})
</Button>


)

     })
        
    }


return(<div style={{width:'100%',marginTop:20,display:'flex',justifyContent:'center',flexDirection:'column',overflow:'hidden'}}>
    <div style={{width:'100%',marginLeft:'11rem'}}>
        {buttonShow()}
        </div>
        <div style={{width:'100%',maxHeight:500,display:'flex',justifyContent:'center',alignItems:'center'}}>
            {imageShow()}
        </div>

</div>)

}