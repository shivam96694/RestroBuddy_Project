import { Avatar, Button, Grid2, TextField, FormControl, Select, InputLabel, MenuItem, Typography, Stack, FormControlLabel, FormGroup, FormHelperText, FormLabel, Radio, RadioGroup } from "@mui/material";
import Switch from '@mui/material/Switch';
import { styled } from '@mui/material/styles';
import { CloudUpload } from "@mui/icons-material";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { getData, postData } from "../../../services/FetchNodeServices";
import TitleBar from "../../components/TitleBar";
import iconPic from '../../../assets/image10.png'
import { useStyles } from "./FoodInterfaceCss";

export default function FoodInterface() {
  const classes = useStyles();
  const [iconPicture, setIconPicture] = useState({ file: iconPic, bytes: "" })
  const [category, setCategory] = useState([])
  const [isChecked, setIsChecked] = useState(false);
  const [foodTypeLabel, setFoodTypeLabel] = useState("Vegetarian");
  const [subCategory, setSubCategory] = useState([])
  const [foodItemName, setFoodItemName] = useState('')
  const [categoryId, setCategoryId] = useState('')
  const [price, setPrice] = useState('')
  const [subCategoryId, setSubCategoryId] = useState('')
  const [foodType, setFoodType] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [offerPrice, setOfferPrice] = useState('')
  const [status, setStatus] = useState('Available')
    const [quantityType,setQuantityType]=useState('')

        var ADMIN=JSON.parse(localStorage.getItem('ADMIN'))
const [restaurantId, setRestaurantId] = useState(ADMIN.restaurantid)
  const [error, setError] = useState({})

 const handleChange = (event) => {
    setQuantityType(event.target.value);
  };
     const handleradio=(e)=>{
    setStatus(e.target.value)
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

    if (subCategoryId.length == 0) {
      handleError('subCategoryId', 'SubCategory Id Should Not Be Blank...')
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

    if (iconPicture.bytes.length == 0) {
      handleError('iconPicture', 'Pls select icon image... ')
      err = true
    }

    return err
  }

  const fetchAllCategory = async () => {
    var response = await getData("categorysub/fetch_all_category")
    setCategory(response.data)
  }

  const fetchAllSubCategory = async (categoryid) => {
    var response = await postData("categorysub/fetch_all_subcategory", { categoryid: categoryid })
    setSubCategory(response.data)
  }

  useEffect(function () {
    fetchAllCategory()
  }, [])

  const handleIconChange = (event) => {
    setIconPicture({ file: URL.createObjectURL(event.target.files[0]), bytes: event.target.files[0] })
  }


  const handleCategoryChange = (event) => {
    setCategoryId(event.target.value)
    fetchAllSubCategory(event.target.value)
  }


  const fillCategory = () => {
    return category.map((item) => {
      return <MenuItem value={item.categoryid}>{item.categoryname}</MenuItem>
    })
  }


  const fillSubCategory = () => {
    return subCategory.map((item) => {
      return <MenuItem value={item.subcategoryid}>{item.subcategoryname}</MenuItem>
    })
  }

  const handleFoodTypeChange = () => {
    setIsChecked((prev) => {
      const newValue = !prev;
      setFoodTypeLabel(newValue ? "Non-Vegetarian" : "Vegetarian");
      return newValue;
    });
  }

  const handleStatusChange = (event) => {
    setStatus(event.target.value)
  }

  const handleReset = async () => {
    setCategoryId('')
    setSubCategoryId('')
   // setRestaurantId('')
    setPrice('')
    setFoodType(true)
    setOfferPrice('')
    setStatus('')
    setIngredients('')
    setIconPicture({ file: iconPic, bytes: '' })
    setFoodItemName('')
    setQuantityType('')
  }

  const handleSubmit = async () => {

    var err = validate()
    if (!err) {
      var formData = new FormData()
      formData.append("restaurantid", restaurantId)
      formData.append("categoryid", categoryId)
      formData.append("subcategoryid", subCategoryId)
      formData.append("fooditemname", foodItemName)
      formData.append("price", price)
      formData.append("ingredients", ingredients)
      formData.append("offerprice", offerPrice)
      formData.append("status", status)
      formData.append("fileicon", iconPicture.bytes)
      formData.append("foodtype", foodTypeLabel)
      formData.append("createdat", new Date())
      formData.append("updatedat", new Date())
          formData.append("quantitytype",quantityType)


      var response = await postData('food/submit_food', formData)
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
  return (
    <div className={classes.class1}>
      <div className={classes.class2}>
        <TitleBar title="New Food" url={'/admindashboard/displayallfood'} />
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
            <FormControl fullWidth error={error.subCategoryId}>
              <InputLabel>SubCategoryId</InputLabel>
              <Select value={subCategoryId} onFocus={() => handleError('subCategoryId', '')} onChange={(e) => setSubCategoryId(e.target.value)} label="SubCategory">
                {fillSubCategory()}
              </Select>
              <FormHelperText>{error.subCategoryId}</FormHelperText>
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
                defaultValue="Available "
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
            <Button
              fullWidth onClick={handleSubmit} variant='contained'>
              Submit
            </Button>
          </Grid2>

          <Grid2 item size={{ xs: 6 }} >
            <Button
              fullWidth onClick={handleReset} variant='contained'>
              Reset
            </Button>
          </Grid2>


        </Grid2>


      </div>
    </div>

  )

}