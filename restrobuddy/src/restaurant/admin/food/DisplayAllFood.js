import { Avatar, Button, Grid2, TextField, FormControl, Select, InputLabel, MenuItem, Typography, Stack, FormControlLabel, FormGroup, FormHelperText, FormLabel, Radio, RadioGroup } from "@mui/material";
import Switch, { SwitchProps } from '@mui/material/Switch';
import { styled } from '@mui/material/styles';
import { CloudUpload } from "@mui/icons-material";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { getData, postData } from "../../../services/FetchNodeServices";
import TitleBar from "../../components/TitleBar";
import iconPic from '../../../assets/image10.png'
import { useStyles } from "./FoodInterfaceCss";
import { Dialog, DialogContent, DialogTitle, DialogActions } from "@mui/material";
import MaterialTable from "@material-table/core";
import { useNavigate } from "react-router-dom";
import { serverURL } from "../../../services/FetchNodeServices";

export default function DisplayAllFood() {
    const classes = useStyles();
    const navigate=useNavigate();
    const [foodItemId, setFoodItemId] = useState('')
    const [foods, setFoods] = useState([])
    const [category, setCategory] = useState([])
    const [subcategory, setSubcategory] = useState([])
    const [open, setOpen] = useState(false)

    /************************* *****************/
    const [iconPicture, setIconPicture] = useState({ file: iconPic, bytes: "" })
    const [isChecked, setIsChecked] = useState(false);
    const [foodTypeLabel, setFoodTypeLabel] = useState("Vegetarian");
    const [isRadio, setIsRadio] = useState(false);
    const [foodItemName, setFoodItemName] = useState('')
    const [categoryId, setCategoryId] = useState('')
    const [price, setPrice] = useState('')
    const [subcategoryId, setSubcategoryId] = useState('')
    const [foodType, setFoodType] = useState('')
    const [ingredients, setIngredients] = useState('')
    const [offerPrice, setOfferPrice] = useState('')
    const [status, setStatus] = useState('Available')
    const [restaurantId, setRestaurantId] = useState('')
    const [error, setError] = useState({})
    const [pictureOpen, setPictureOpen] = useState(false)
    const [editPicture, setEditPicture] = useState({ file: '', bytes: '' })
    const [buttonState, setButtonState] = useState(true)
    const [tempPicture, setTempPicture] = useState('')
    const [quantityType,setQuantityType]=useState('')



    const handleChange = (event) => {
      setQuantityType(event.target.value);
    };

    

    const handleEditImage = async () => {
        var formData = new FormData()
        formData.append('fooditemid', foodItemId)
        formData.append('picture', editPicture.bytes)
        var response = await postData('food/edit_food_images', formData)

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
        fetchAllFood()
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



    const handleEditPicture = (rid, picture) => {
        setEditPicture({ file: picture, bytes: '' })
        setTempPicture(picture)
        setFoodItemId(rid)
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

        if (categoryId.length == 0) {
            handleError('categoryId', 'Category Id Should Not Be Blank...')
            err = true

        }

        if (subcategoryId.length == 0) {
            handleError('subcategoryId', 'Subcategory Id Should Not Be Blank...')
            err = true

        }

        if (ingredients.length == 0) {
            handleError('ingredients', 'Ingredients Should Not Be Blank...')
            err = true

        }

        if (foodItemName.length == 0) {
            handleError('foodItemName', 'Food Name Name Should Not Be Blank...')
            err = true
        }

        if (price.length == 0) {
            handleError('price', 'Price Name Name Should Not Be Blank...')
            err = true
        }



        if (offerPrice.length == 0) {
            handleError('offerPrice', 'Offer Price Name Name Should Not Be Blank...')
            err = true
        }

        /*if(iconPicture.bytes.length ==0){
            handleError('iconPicture', 'Pls select icon image... ')
            err = true
        }*/

        return err
    }

    const fetchAllCategory = async () => {
        var response = await getData("categorysub/fetch_all_category")
        setCategory(response.data)
    }

    const fetchAllSubcategory = async (categoryid) => {
        var response = await postData("categorysub/fetch_all_subcategory", { categoryid: categoryid })
        setSubcategory(response.data)
    }

    useEffect(function () {
        fetchAllCategory()
    }, [])




    const handleCategoryChange = (event) => {
        setCategoryId(event.target.value)
        fetchAllSubcategory(event.target.value)
    }


    const fillCategory = () => {
        return category.map((item) => {
            return <MenuItem value={item.categoryid}>{item.categoryname}</MenuItem>
        })
    }


    const fillSubcategory = () => {
        return subcategory.map((item) => {
            return <MenuItem value={item.subcategoryid}>{item.subcategoryname}</MenuItem>
        })
    }

    const handleFoodTypeChange = () => {
        setIsChecked((prev) => {
            const newValue = !prev;
            setFoodType(newValue ? "Non-Vegetarian" : "Vegetarian")
            setFoodTypeLabel(newValue ? "Non-Vegetarian" : "Vegetarian");
            return newValue;
        });
    }

    const handleStatusChange = (event) => {
        setStatus(event.target.value)
    }

    const handleDelete = async () => {



        Swal.fire({
            title: "Do you want to delete the restaurant?",
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: "Delete",
            denyButtonText: `Don't Delete`
        }).then(async (result) => {
            /* Read more about isConfirmed, isDenied below */
            if (result.isConfirmed) {

                var body = { "fooditemid": foodItemId }

                var response = await postData('food/delete_food_data', body)
                if (response.status) {
                    fetchAllFood()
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
                Swal.fire("Food are not delete", "", "info");
            }
        });
    }

    const handleSubmit = async () => {

        var err = validate()
        if (!err) {
            var body = {
                "restaurantid": restaurantId,
                "categoryid": categoryId,
                "subcategoryid": subcategoryId,
                "fooditemid": foodItemId,
                "fooditemname": foodItemName,
                "price": price,
                "ingredients": ingredients,
                "offerprice": offerPrice,
                "status": status,
                "foodtype": foodTypeLabel,
                "createdat": new Date(),
                "updatedat": new Date(),
                    "quantitytype":quantityType

            }
            var response = await postData('food/edit_food_data', body)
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
        fetchAllFood()

    }

    const IOSSwitch = styled((props) => (
        <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
    ))(({ theme }) => ({
        width: 42,
        height: 26,
        padding: 0,
        '& .MuiSwitch-switchBase': {
            padding: 0,
            margin: 2,
            transitionDuration: '300ms',
            '&.Mui-checked': {
                transform: 'translateX(16px)',
                color: '#fff',
                '& + .MuiSwitch-track': {
                    backgroundColor: '#65C466',
                    opacity: 1,
                    border: 0,
                    ...theme.applyStyles('dark', {
                        backgroundColor: '#2ECA45',
                    }),
                },
                '&.Mui-disabled + .MuiSwitch-track': {
                    opacity: 0.5,
                },
            },
            '&.Mui-focusVisible .MuiSwitch-thumb': {
                color: '#33cf4d',
                border: '6px solid #fff',
            },
            '&.Mui-disabled .MuiSwitch-thumb': {
                color: theme.palette.grey[100],
                ...theme.applyStyles('dark', {
                    color: theme.palette.grey[600],
                }),
            },
            '&.Mui-disabled + .MuiSwitch-track': {
                opacity: 0.7,
                ...theme.applyStyles('dark', {
                    opacity: 0.3,
                }),
            },
        },
        '& .MuiSwitch-thumb': {
            boxSizing: 'border-box',
            width: 22,
            height: 22,
        },
        '& .MuiSwitch-track': {
            borderRadius: 26 / 2,
            backgroundColor: '#E9E9EA',
            opacity: 1,
            transition: theme.transitions.create(['background-color'], {
                duration: 500,
            }),
            ...theme.applyStyles('dark', {
                backgroundColor: '#39393D',
            }),
        },
    }));

    /************************* *****************/


    const handleClose = () => {
        setOpen(false)
    }

    const openDialog = (rowData) => {
        setOpen(true)
        setRestaurantId(rowData.restaurantid)
        setFoodItemId(rowData.fooditemid)
        fetchAllSubcategory(rowData.categoryid)
        setCategoryId(rowData.categoryid)
        setSubcategoryId(rowData.subcategoryid)
        setFoodItemName(rowData.fooditemname)
        setPrice(rowData.price)
        setOfferPrice(rowData.offerprice)
        setIngredients(rowData.ingredients)
        setStatus(rowData.status)
        setFoodType(rowData.foodtype)
         setQuantityType(rowData.quantitytype)
        setIsChecked(rowData.foodtype==="Non-Vegetarian")
        setFoodTypeLabel(rowData.foodtype==="Non-Vegetarian" ? "Non-Vegetarian" : "Vegetarian"
  
        )

    }


    const displayFoodDetails = () => {
        return (<div>
            <Dialog open={open}
                onclose={handleClose}
            >
                <DialogContent>
                    <div>
                        <div>
                            <TitleBar title="Edit Food" />
                            <Grid2 container spacing={2}>

                                <Grid2 item size={{ xs: 4 }}>
                                    <TextField onFocus={() => handleError('restaurantId', '')} error={error.restaurantId} helperText={error.restaurantId} value={restaurantId} onChange={(e) => setRestaurantId(e.target.value)} fullWidth label='Restaurant Id' />
                                </Grid2>

                                <Grid2 item size={{ xs: 4 }}>
                                    <FormControl fullWidth error={error.categoryId} >
                                        <InputLabel>CategoryId</InputLabel>
                                        <Select value={categoryId} onFocus={() => handleError('categoryId', '')} onChange={handleCategoryChange} label="Category">
                                            {fillCategory()}
                                        </Select>
                                        <FormHelperText>{error.categoryId}</FormHelperText>
                                    </FormControl>
                                </Grid2>

                                <Grid2 item size={{ xs: 4 }}>
                                    <FormControl fullWidth error={error.subcategoryId}>
                                        <InputLabel>SubcategoryId</InputLabel>
                                        <Select value={subcategoryId} onFocus={() => handleError('subcategoryId', '')} onChange={(e) => setSubcategoryId(e.target.value)} label="Subcategory">
                                            {fillSubcategory()}
                                        </Select>
                                        <FormHelperText>{error.subcategoryId}</FormHelperText>
                                    </FormControl>
                                </Grid2>

                                <Grid2 item size={{ xs: 4 }}>
                                    <TextField onFocus={() => handleError('foodItemName', '')} error={error.foodItemName} helperText={error.foodItemName} value={foodItemName} onChange={(e) => setFoodItemName(e.target.value)} fullWidth label='Food Item Name' />
                                </Grid2>

                                <Grid2 item size={{ xs: 4 }}>
                                    <TextField onFocus={() => handleError('price', '')} error={error.price} helperText={error.price} value={price} onChange={(e) => setPrice(e.target.value)} fullWidth label='Price' />
                                </Grid2>

                                <Grid2 item size={{ xs: 4 }}>
                                    <TextField onFocus={() => handleError('offerPrice', '')} error={error.offerPrice} helperText={error.offerPrice} value={offerPrice} onChange={(e) => setOfferPrice(e.target.value)} fullWidth label='Offer Price' />
                                </Grid2>

                                <Grid2 item size={{ xs: 12 }}>
                                    <TextField onFocus={() => handleError('ingredients', '')} error={error.ingredients} helperText={error.ingredients} value={ingredients} onChange={(e) => setIngredients(e.target.value)} fullWidth label='Ingridents' />
                                </Grid2>

                                <Grid2 item size={{ xs: 4 }}>
                                    <FormControl>
                                        <FormLabel id="demo-row-radio-buttons-group-label" >Status</FormLabel>
                                        <RadioGroup
                                            row
                                            aria-labelledby="demo-row-radio-buttons-group-label"
                                            value={status}

                                            name="radio-buttons-group"
                                            onChange={handleStatusChange}
                                        >
                                            <FormControlLabel value="Available " control={<Radio />} label="Available" />
                                            <FormControlLabel value="Non-Available " control={<Radio />} label="Non-Available" />
                                        </RadioGroup>
                                    </FormControl>
                                </Grid2>

                                 <Grid2 item size={4}>
<FormControl fullWidth>
        <InputLabel>Quantity Type</InputLabel>
        <Select
          value={quantityType}
          label="Quantity Type"
          onChange={handleChange}
        >
        <MenuItem  value='Fixed'>Fixed</MenuItem>
          <MenuItem value='Half,Full'>Half,Full</MenuItem>
          <MenuItem value='250g,500,1kg'>250g,500,1kg</MenuItem>
        </Select>
      </FormControl>
</Grid2>

                                <Grid2 item size={{ xs: 4 }}>

                                    <FormControl>
                                        <FormLabel id="demo-row-radio-buttons-group-label" >Food Type</FormLabel>

                                        <FormControlLabel
                                            control={<IOSSwitch sx={{ m: 1 }} checked={!isChecked} onChange={handleFoodTypeChange} value={foodType} />}
                                            label={foodTypeLabel}
                                        />


                                    </FormControl>
                                </Grid2>

                               


                                <Grid2 item size={{ xs: 6 }}>
                                    <Button
                                        fullWidth onClick={handleSubmit} variant='contained'>
                                        Edit
                                    </Button>
                                </Grid2>

                                <Grid2 item size={{ xs: 6 }} >
                                    <Button
                                        fullWidth onClick={handleDelete} variant='contained'>
                                        Delete
                                    </Button>
                                </Grid2>


                            </Grid2>
                        </div>
                    </div>


                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>close</Button>
                </DialogActions>

            </Dialog>
        </div>


        )
    }


    const fetchAllFood = async () => {
        var res = await getData('food/display_all')
        setFoods(res.data)
    }

    useEffect(function () { fetchAllFood() }, [])

    function displayAll() {
        return (
            <MaterialTable
                title='List of Food'
                columns={[{ title: "Food Id", field: 'fooditemid' },
                { title: "Restaurant Name", field: "restaurantname" },
                { title: "Category Name", field: "categoryname" },
                { title: "SubCategory Name", field: "subcategoryname" },
                { title: "Food Name", field: "fooditemname" },
             { title: 'Quantity Type', field: 'quantitytype' },
                { title: "Prices", render: (rowData) => <div><div><b>Price:</b>{rowData.price}</div><div><b>Offer Price:</b>{rowData.offerprice}</div></div> },
                { title: "Status", render: (rowData) => <div><div>{rowData.foodtype}</div><div>{rowData.status}</div></div> },
                { title: "Icon", render: (rowData) => <div><img src={`${serverURL}/images/${rowData.icon}`} className={classes.picStyle} onClick={() => handleEditPicture(rowData.fooditemid, `${serverURL}/images/${rowData.icon}`)} style={{ cursor: 'pointer' }} /></div> },


                ]}
                data={foods}
                actions={[
                    {
                        icon: 'edit',
                        tooltip: 'Edit Subcategory Details',
                        onClick: (event, rowData) => openDialog(rowData),
                    },
                    {
                      icon: 'add',
                      isFreeAction:true,
                      tooltip: 'Add New Restaurant ',
                      onClick: (event, rowData) =>  navigate('/restaurantdashboard/foodinterface')
                    }
                ]}



            />
        );

    }




    return (<div className={classes.class1}>
        <div className={classes.display_box}>
            {displayAll()}
            {displayFoodDetails()}
            {DialogEditPicture()}
        </div>
    </div>

    )
}
