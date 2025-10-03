import { Avatar, Button, Grid2, TextField, FormControl, Select, InputLabel, MenuItem, FormHelperText } from "@mui/material";
import CategoryTitleBar from "../../components/CategoryTitleBar";
import { useStyles } from "../category/CategoryInterfaceCss";
import { CloudUpload } from "@mui/icons-material";
import iconPic from '../../../assets/image7.png'
import { useState, useEffect } from "react";
import { getData, postData } from "../../../services/FetchNodeServices";
import Swal from "sweetalert2";
export default function CategoryInterface() {
    const classes = useStyles();
    const [iconPicture, setIconPicture] = useState({ file: iconPic, bytes: "" })
    const [categoryName, setCategoryName] = useState('')
        var ADMIN=JSON.parse(localStorage.getItem('ADMIN'))
const [restaurantId, setRestaurantId] = useState(ADMIN.restaurantid)
    const [error, setError] = useState({})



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

        if (iconPicture.bytes.length == 0) {
            handleError('iconPicture', 'Pls select icon image... ')
            err = true
        }
        return err
    }

    const handleIconChange = (event) => {
        setIconPicture({ file: URL.createObjectURL(event.target.files[0]), bytes: event.target.files[0] })
    }

    const handleReset = async () => {
        setCategoryName('')
      //  setRestaurantId('')
        setIconPicture({ file: iconPic, bytes: '' })
    }

    const handleSubmit = async () => {
        var err = validate()
        if (!err) {
            var formData = new FormData()
            formData.append("restaurantid", restaurantId)
            formData.append("categoryname", categoryName)
            formData.append('fileicon', iconPicture.bytes)
            formData.append  ("createdat",new Date())
            formData.append  ("updatedat",new Date())
            
            var response = await postData('category/submit_category', formData)
            if (response.status) {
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






    return (
        <div className={classes.class1}>
            <div className={classes.class2}>
                <CategoryTitleBar title="New Category" url={'/admindashboard/displayallcategory'}/>
                <Grid2 container spacing={2}>

                    <Grid2 item size={{ xs: 12 }}>
                        <TextField onFocus={() => handleError('restaurantId', '')} error={error.restaurantId} helperText={error.restaurantId} value={restaurantId} onChange={(e) => setRestaurantId(e.target.value)} fullWidth label='Restaurant Id' />
                    </Grid2>

                    <Grid2 item size={{ xs: 12 }}>
                        <TextField onFocus={() => handleError('categoryName', '')} error={error.categoryName} helperText={error.categoryName} value={categoryName} onChange={(e) => setCategoryName(e.target.value)} fullWidth label='Category Name' />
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
                        <Button onClick={handleReset} fullWidth variant='contained'>
                            Reset
                        </Button>
                    </Grid2>


                </Grid2>


            </div>
        </div>)
}