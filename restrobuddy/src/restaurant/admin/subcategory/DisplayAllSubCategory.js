import { Avatar,Button,Grid2,TextField,FormControl,Select,InputLabel,MenuItem,FormHelperText } from "@mui/material";
import { CloudUpload } from "@mui/icons-material";
import { useEffect } from "react";
import { useState } from "react";
import Swal from "sweetalert2";
import { useStyles } from "./SubCategoryInterfaceCss";
import { getData,postData } from "../../../services/FetchNodeServices";
import TitleBar from "../../components/TitleBar";
import iconPic from '../../../assets/image9.png'
import { Dialog, DialogContent, DialogTitle, DialogActions } from "@mui/material";
import MaterialTable from "@material-table/core";
import { useNavigate } from "react-router-dom";
import { serverURL } from "../../../services/FetchNodeServices";

export default function DisplayAllSubCategory(){
    const classes=useStyles();
    const navigate=useNavigate();
    const [subCategoryId,setSubCategoryId] = useState('')
    const [subCategories,setSubCategories] = useState([])
    const [category,setCategory]=useState([])
    const [open, setOpen] = useState(false)

    /**Subcategories States ***************/
 
    const [iconPicture, setIconPicture] = useState({ file: iconPic, bytes: "" })
    const [subCategoryName,setSubCategoryName]=useState('')
    const [restaurantId,setRestaurantId]=useState('')
    const [categoryId,setCategoryId]=useState('')
    const [error, setError] = useState({})
    const [pictureOpen, setPictureOpen] = useState(false)
    const [editPicture, setEditPicture] = useState({ file: '', bytes: '' })
    const [buttonState, setButtonState] = useState(true)
    const [tempPicture, setTempPicture] = useState('')

 


    const handleEditImage = async () => {
        var formData = new FormData()
        formData.append('subcategoryid', subCategoryId)
        formData.append('picture', editPicture.bytes)
        var response = await postData('subcategory/edit_subcategory_images', formData)

        if (response.status) {
            Swal.fire({

                icon: "success",
                title: response.message,
                showConfirmButton: false,
                timer: 3000,
                toast: true
            });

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
        setButtonState(!buttonState)
        setPictureOpen(false)
        fetchAllSubCategory()
    }


 const handleCancel=()=>{
    setButtonState(true)
    setEditPicture({ file: tempPicture, bytes: '' })
 }



    const showSaveEditButton = () => {
        return (
            <div style={{ display: "flex", width: 200, justifyContent: 'space-between' }}>
                <Button variant="contained" onClick={handleEditImage} >Save</Button>
                <Button variant="contained" onClick={handleCancel}>Cancel</Button>


            </div>
        )

    }



const handleEditPicture=(rid,picture)=>{
 setEditPicture({ file: picture, bytes: '' })
 setTempPicture(picture)
 setSubCategoryId(rid)
setPictureOpen(true)
}

    const handleEditPictureClose = () => {
        setPictureOpen(!buttonState)

    }


    const handlePictureChange = (event) => {
        setEditPicture({
            file: URL.createObjectURL(event.target.files[0]), bytes: event.target.files[0]

        });
        setButtonState(!buttonState)
    }
 
    const DialogEditPicture=()=>{

      return <div>
        <Dialog open={pictureOpen} onclose={handleEditPictureClose}>
        <DialogTitle>Edit Icon Picture</DialogTitle>
        <DialogContent>
        <div style={{width:400}}>
         <Grid2 container spacing={2}>
            <Grid2 item size={{xs:6}} className={classes.class3}>
           <Avatar 
           alt="Icon"
           src={editPicture.file}
           sx={{ width: 56, height: 56, marginBottom: 1 }}
           variant="rounded"
           />
            </Grid2>

           <Grid2 item size={{xs:6}} className={classes.class3}>
                            {buttonState ?
                                    <Button
                                        variant="contained"
                                        startIcon={<CloudUpload />}
                                        component='label'
                                        onFocus={() => handleError('iconPicture', '')}
                                        fullWidth
                                    >
                                        Upload
                                        <input onChange={handlePictureChange} type="file" accept="image/*" multiple hidden />

                                    </Button> : showSaveEditButton()}

           </Grid2>

           <Grid2 item size={{ xs: 12 }} className={classes.class3}>
                                <div className={classes.class4}>{error.iconPicture}</div>
                            </Grid2>

         </Grid2>
        </div>
        </DialogContent>
        <DialogActions>
                    <Button onClick={() => setPictureOpen(false)}>Close</Button>
                </DialogActions>
        </Dialog>
      </div>

    }





    const handleError = (label, errorMessage) => {
        setError((prev) => ({ ...prev, [label]: errorMessage }))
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
    
  
    
    return err
    }
    
    const fetchAllCategory=async()=>{
        var response=await getData("categorysub/fetch_all_category")
        setCategory(response.data)
    }
    
    useEffect(function(){
        fetchAllCategory()
    },[])
    
    
    
   
    
    const handleCategoryChange=(event)=>{
        setCategoryId(event.target.value)
    }
    
    const fillCategory=()=>{
        return category.map((item)=>{
            return <MenuItem value={item.categoryid}>{item.categoryname}</MenuItem>
        })
    }
    


const handleDelete=async()=>{
    Swal.fire({
        title: "Do you want to delete the category?",
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: "Delete",
        denyButtonText: `Don't Delete`
    }).then(async (result)=>{
        /* Read more about isConfirmed, isDenied below */
        if (result.isConfirmed) {

            var body = { "subcategoryid": subCategoryId }

            var response = await postData('subcategory/delete_subcategory_data', body)
            if (response.status) {
                fetchAllSubCategory()
                Swal.fire("Deleted!", "", "success");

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


        } else if (result.isDenied) {
            Swal.fire("SubCategory are not delete", "", "info");
        }
    })
}

    const handleSubmit= async()=>{
        var err =validate()
        if(!err){
            var body={
                "restaurantid": restaurantId,
                "categoryid": categoryId,
                "subcategoryid": subCategoryId,
                "subcategoryname": subCategoryName,
                "createdat": new Date(),
                "updatedat": new Date()
            }
            var response=await postData('subcategory/edit_subcategory_data',body)
            if(response.status){
                Swal.fire({
                    icon: "success",
                    title: response.message,
                    showConfirmButton: false,
                    timer: 3000,
                    toast: true
                });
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
        setOpen(false)
        fetchAllSubCategory()
    }


    /********************************** */

const handleClose=()=>{
    setOpen(false)
}

    const openDialog=(rowData)=>{
        setOpen(true)
        setSubCategoryId(rowData.subCategoryid)
        setCategoryId(rowData.categoryid)
        setRestaurantId(rowData.restaurantid)
        setSubCategoryName(rowData.subCategoryname)
    }
    const displaySubCategoryDetails=()=>{
        return(
            <div>
                <Dialog open={open}
                onclose={handleClose}
                >
                    <DialogContent>
                        <div>
                            <div>
                       <TitleBar title="Edit SubCategory" />
                       <Grid2 container spacing={2}>

                       <Grid2 item size={{ xs: 12 }}>
    <TextField onFocus={()=>handleError('restaurantId','')} error={error.restaurantId} helperText={error.restaurantId} value={restaurantId} onChange={(e) => setRestaurantId(e.target.value)} fullWidth label='Restaurant Id' />
    </Grid2>

    <Grid2  item size={{xs:12}}>
<FormControl fullWidth error={error.categoryId}>
    <InputLabel>CategoryId</InputLabel>
    <Select value={categoryId} onFocus={()=>handleError('categoryId','')} onChange={handleCategoryChange} label="State">
      {fillCategory()}
    </Select>
    <FormHelperText>{error.categoryId}</FormHelperText>
</FormControl>
    </Grid2>


    <Grid2 item size={{ xs: 12 }}>
    <TextField onFocus={()=>handleError('subCategoryName')} error={error.subCategoryName} helperText={error.subCategoryName} value={subCategoryName} onChange={(e) => setSubCategoryName(e.target.value)}   fullWidth label='SubCategory Name' />
    </Grid2>

    <Grid2 item size={{ xs: 6 }}>
                        <Button onClick={handleSubmit}
                            fullWidth variant='contained'>
                            Edit
                        </Button>
                    </Grid2>

                    <Grid2 item size={{ xs: 6 }} >
                        <Button onClick={handleDelete}
                          fullWidth variant='contained'>
                            Delete
                        </Button>
                    </Grid2>




                       </Grid2>
                            </div>
                        </div>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={handleClose}>Close</Button>
                    </DialogActions>
                </Dialog>
            </div>
        )
    }


const fetchAllSubCategory = async () =>{
    var res =await getData('subcategory/display_all')
    setSubCategories(res.data)
}
useEffect(function(){fetchAllSubCategory()},[])


function displayAll(){
    return (
        <MaterialTable
            title='List of SubCategory'
            columns={[{ title: "SubCategory Id", field: "subcategoryid" },
                
                { title: "Restaurant Name", field: "restaurantname" },
            
            { title: "Category Name", field: "categoryname" },
            { title: "SubCategory Name", field: "subcategoryname" },
            { title: "Icon", render:(rowData) => <div><img src={`${serverURL}/images/${rowData.icon}`} className={classes.picStyle}  onClick={()=>handleEditPicture(rowData.subcategoryid,`${serverURL}/images/${rowData.icon}`)}  style={{ cursor:'pointer' }} /></div> },
            
            
                        ]}
            data={subCategories}
            actions={[
                {
                    icon: 'edit',
                    tooltip: 'Edit SubCategory Details',
                    onClick: (event, rowData) => openDialog(rowData),
                },
                {
                  icon: 'add',
                  isFreeAction:true,
                  tooltip: 'Add New Restaurant ',
                  onClick: (event, rowData) => navigate('/restaurantdashboard/subcategoryinterface')
                }
            ]}



        />
    );
}

return(<div className={classes.class1}>
    <div className={classes.display_box}>
{displayAll()}
{displaySubCategoryDetails()}
{DialogEditPicture()}
    </div>
</div>

)


}