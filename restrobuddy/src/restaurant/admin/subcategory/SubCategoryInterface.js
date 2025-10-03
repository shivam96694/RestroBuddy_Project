import { Avatar,Button,Grid2,TextField,FormControl, Select, InputLabel, MenuItem, FormHelperText } from "@mui/material";
import { CloudUpload } from "@mui/icons-material";
import { useState,useEffect } from "react";
import Swal from "sweetalert2";
import { useStyles } from "./SubCategoryInterfaceCss";
import { getData,postData } from "../../../services/FetchNodeServices";
import TitleBar from "../../components/TitleBar";
import iconPic from '../../../assets/image9.png'

export default function SubCategoryInterface(){
const classes=useStyles();
const [iconPicture, setIconPicture] = useState({ file: iconPic, bytes: "" })
const [category,setCategory]=useState([])
const [subCategoryName,setSubCategoryName]=useState('')
const [categoryId,setCategoryId]=useState('')
        var ADMIN=JSON.parse(localStorage.getItem('ADMIN'))
const [restaurantId, setRestaurantId] = useState(ADMIN.restaurantid)
const [error, setError] = useState({})
const handleError=(label,errorMessage)=>{
    setError((prev)=>({...prev,[label]:errorMessage}))
}

const validate=()=>{
    var err = false

if(restaurantId.length==0){
    handleError('restaurantId','Restaurant Id Should Not Be Blank...')
    err = true

}

if(categoryId.length==0){
    handleError('categoryId','Category Id Should Not Be Blank...')
    err = true

}

if(subCategoryName.length==0){
    handleError('subCategoryName','SubCategory Name Should Not Be Blank...')
    err = true
}

if(iconPicture.bytes.length ==0){
    handleError('iconPicture', 'Pls select icon image... ')
    err = true
}

return err
}

const fetchAllCategory=async()=>{
    var response=await getData("categorysub/fetch_all_category")
    setCategory(response.data)
}

useEffect(function(){
    fetchAllCategory()
},[])



const handleIconChange=(event)=>{
    setIconPicture({ file: URL.createObjectURL(event.target.files[0]), bytes: event.target.files[0] })
}

const handleCategoryChange=(event)=>{
    setCategoryId(event.target.value)
}

const fillCategory=()=>{
    return category.map((item)=>{
        return <MenuItem value={item.categoryid}>{item.categoryname}</MenuItem>
    })
}

const handleReset = async ()=>{
setCategoryId('')
//setRestaurantId('')
setSubCategoryName('')
setIconPicture({file: iconPic, bytes: ''})

}
 const handleSubmit =async () =>{
var err = validate()
if(!err){
var formData = new FormData()
formData.append("restaurantid",restaurantId)
formData.append("categoryid",categoryId)
formData.append("subcategoryname",subCategoryName)
formData.append("fileicon",iconPicture.bytes)
formData.append  ("createdat",new Date())
formData.append  ("updatedat",new Date())


var response =await postData('subcategory/submit_subcategory',formData)
if(response.status){
    Swal.fire({
        icon: "success",
        title: response.message,
        showConfirmButton: false,
        timer: 3000,
        toast: true
    });
    handleReset()
}
else {
    Swal.fire({

        icon: "error",
        title: response.message,
        showConfirmButton: false,
        timer: 3000,
        toast: true
    });
}
}

}

 


    return(
        <div className={classes.class1}>
            <div className={classes.class2}>
                <TitleBar title="New SubCategory " url={'/admindashboard/displayallsubcategory'}/>
<Grid2 container spacing={2}>
  
    <Grid2 item size={{ xs: 12 }}>
    <TextField onFocus={()=>handleError('restaurantId','')} error={error.restaurantId} helperText={error.restaurantId} value={restaurantId} onChange={(e) => setRestaurantId(e.target.value)} fullWidth label='Restaurant Id' />
    </Grid2>

    <Grid2  item size={{xs:12}}>
<FormControl fullWidth error={error.categoryId}>
    <InputLabel>CategoryId</InputLabel>
    <Select value={categoryId} onFocus={()=>handleError('categoryId','')} onChange={handleCategoryChange} label="Category">
      {fillCategory()}
    </Select>
    <FormHelperText>{error.categoryId}</FormHelperText>
</FormControl>
    </Grid2>


    <Grid2 item size={{ xs: 12 }}>
    <TextField onFocus={()=>handleError('subCategoryName')} error={error.subCategoryName} helperText={error.subCategoryName} value={subCategoryName} onChange={(e) => setSubCategoryName(e.target.value)}   fullWidth label='SubCategory Name' />
    </Grid2>



    <Grid2 item size={{ xs: 6 }} className={classes.class3}>
                        <Avatar
                            alt="Icon"
                            src={iconPicture.file}
                            sx={{ width: 56, height: 56, marginBottom: 1 }}
                            variant="rounded"
                        />
                    </Grid2>



                    <Grid2 item size={{ xs: 6 }} className={classes.class3}>

                        <Button
                            variant="contained"
                            startIcon={<CloudUpload />}
                            component='label'
                            onFocus={() => handleError('iconPicture', '')}
                            fullWidth
                        >
                            Upload Icon
                            <input onChange={handleIconChange} type="file" accept="image/*" multiple hidden />

                        </Button>

                        
                    </Grid2>

                    <Grid2 item size={{ xs: 12 }} className={classes.class3}>
                    <div className={classes.class4}>{error.iconPicture}</div>
</Grid2>


<Grid2 item size={{ xs: 6 }}>
                        <Button onClick={handleSubmit}
                            fullWidth variant='contained'>
                            Submit
                        </Button>
                    </Grid2>

                    <Grid2 item size={{ xs: 6 }} >
                        <Button onClick={handleReset}
                          fullWidth variant='contained'>
                            Reset
                        </Button>
                    </Grid2>



</Grid2>
            </div>
        </div>
    )
}