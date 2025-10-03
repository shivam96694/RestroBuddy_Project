import { Avatar, Button, Grid2, TextField, FormControl, Select, InputLabel, MenuItem, FormHelperText } from "@mui/material";
import CategoryTitleBar from "../../components/CategoryTitleBar";
import { useStyles } from "../category/CategoryInterfaceCss";
import { CloudUpload } from "@mui/icons-material";
import iconPic from '../../../assets/image7.png'
import { useState, useEffect } from "react";
import { getData, postData } from "../../../services/FetchNodeServices";
import Swal from "sweetalert2";
import { Dialog, DialogContent, DialogTitle, DialogActions } from "@mui/material";
import MaterialTable from "@material-table/core";
import { useNavigate } from "react-router-dom";
import { serverURL } from "../../../services/FetchNodeServices";
export default function DisplayAllCategory() {
    const classes = useStyles();
    const navigate=useNavigate();
    const [categoryId, setCategoryId] = useState('')
    const [categories, setCategories] = useState([])
    const [open, setOpen] = useState(false)
    /**************Categories States****************/

    const [iconPicture, setIconPicture] = useState({ file: iconPic, bytes: "" })
    const [categoryName, setCategoryName] = useState('')
    const [restaurantId, setRestaurantId] = useState('')
    const [error, setError] = useState({})
    const [pictureOpen, setPictureOpen] = useState(false)
    const [editPicture, setEditPicture] = useState({ file: '', bytes: '' })
    const [buttonState, setButtonState] = useState(true)
    const [tempPicture, setTempPicture] = useState('')




    const handleEditImage = async () => {
        var formData = new FormData()
        formData.append('categoryid', categoryId)
        formData.append('picture', editPicture.bytes)
        var response = await postData('category/edit_category_images', formData)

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
        fetchAllCategory()
    }

    const handleCancel = () => {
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

    const handleEditPicture = (rid,picture) => {
        setEditPicture({ file: picture, bytes: '' })

        setTempPicture(picture)
        setCategoryId(rid)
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

    const DialogEditPicture = () => {


        return <div>
            <Dialog open={pictureOpen} onclose={handleEditPictureClose}>
                <DialogTitle>Edit Icon Picture</DialogTitle>
                <DialogContent>
                    <div style={{ width: 400 }}>
                        <Grid2 container spacing={2}>
                            <Grid2 item size={{ xs: 6 }} className={classes.class3}>
                                <Avatar
                                    alt="Icon"
                                    src={editPicture.file}
                                    sx={{ width: 56, height: 56, marginBottom: 1 }}
                                    variant="rounded"
                                />
                            </Grid2>



                            <Grid2 item size={{ xs: 6 }} className={classes.class3}>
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

    const validate = () => {
        var err = false

        if (restaurantId.length == 0) {
            handleError('restaurantId', 'Restaurant Id Should Not Be Blank...')
            err = true
        }

        if (categoryName.length == 0) {
            handleError('categoryName', 'Category Name Should Not Be Blank...')
            err = true
        }


        return err
    }



    const handleDelete = async () => {

        Swal.fire({
            title: "Do you want to delete the category?",
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: "Delete",
            denyButtonText: `Don't Delete`
        }).then(async (result) => {
            /* Read more about isConfirmed, isDenied below */
            if (result.isConfirmed) {

                var body = { "categoryid": categoryId }

                var response = await postData('category/delete_category_data', body)
                if (response.status) {
                    fetchAllCategory()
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
                Swal.fire("Category are not delete", "", "info");
            }
        });
    }

    const handleSubmit = async () => {
        var err = validate()
        if (!err) {
            var body = {
                "restaurantid": restaurantId,
                "categoryid": categoryId,
                "categoryname": categoryName,
                "createdat": new Date(),
                "updatedat": new Date()
            }
            var response = await postData('category/edit_category_data', body)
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

        }
        setOpen(false)
        fetchAllCategory()
    }







    /***************************** */

    const handleClose = () => {
        setOpen(false)
    }

    const openDialog = (rowData) => {
        setOpen(true)
        setCategoryId(rowData.categoryid)
        setRestaurantId(rowData.restaurantid)
        setCategoryName(rowData.categoryname)
    }

    const displayCategoryDetails = () => {
        return (
            <div>
                <Dialog open={open}
                    onClose={handleClose}
                >
                    <DialogContent>
                        <div >
                            <div >
                                <CategoryTitleBar title="Edit Category" />
                                <Grid2 container spacing={2}>

                                    <Grid2 item size={{ xs: 12 }}>
                                        <TextField onFocus={() => handleError('restaurantId', '')} error={error.restaurantId} helperText={error.restaurantId} value={restaurantId} onChange={(e) => setRestaurantId(e.target.value)} fullWidth label='Restaurant Id' />
                                    </Grid2>

                                    <Grid2 item size={{ xs: 12 }}>
                                        <TextField onFocus={() => handleError('categoryName', '')} error={error.categoryName} helperText={error.categoryName} value={categoryName} onChange={(e) => setCategoryName(e.target.value)} fullWidth label='Category Name' />
                                    </Grid2>




                                    <Grid2 item size={{ xs: 6 }}>
                                        <Button onClick={handleSubmit}
                                            fullWidth variant='contained'>
                                            Edit
                                        </Button>
                                    </Grid2>

                                    <Grid2 item size={{ xs: 6 }} >
                                        <Button onClick={handleDelete} fullWidth variant='contained'>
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





    const fetchAllCategory = async () => {
        var res = await getData('category/display_all')
        setCategories(res.data)
    }
    useEffect(function () { fetchAllCategory() }, [])
    function displayAll() {
        return (
            <MaterialTable
                title='List of Category'
                columns={[
                    { title: "Category Id", field: "categoryid" },
                    { title: "Restaurant name", field: "restaurantname" },
                { title: "Category Name", field: "categoryname" },
                { title: "Icon", render:(rowData) => <div><img src={`${serverURL}/images/${rowData.icon}`} className={classes.picStyle} onClick={()=>handleEditPicture(rowData.categoryid,`${serverURL}/images/${rowData.icon}`)} style={{ cursor:'pointer' }} /></div> },
                
                
                            ]}
                data={categories}
                actions={[
                    {
                        icon: 'edit',
                        tooltip: 'Edit Category Details',
                        onClick: (event, rowData) => openDialog(rowData)
                    }
                    ,
              {
                icon: 'add',
                isFreeAction:true,
                tooltip: 'Add New Category ',
                onClick: (event, rowData) =>  navigate('/restaurantdashboard/categoryinterface')
              }
                ]}



            />
        )
    }

    return (<div className={classes.class1}>
        <div className={classes.display_box}>
            {displayAll()}
            {displayCategoryDetails()}
            {DialogEditPicture()}
        </div>
    </div>)



}