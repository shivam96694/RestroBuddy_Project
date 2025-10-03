import { Button,Grid2,TextField,FormControl,FormLabel,FormControlLabel } from "@mui/material";
import styled from "styled-components";
import { getData,postData } from "../../../services/FetchNodeServices";
import Swal from "sweetalert2";
import TitleBar from "../../components/TitleBar";
import { useStyles } from "./TimeInterfaceCss";
import { useState,useEffect } from "react";
import Switch from '@mui/material/Switch';
import { Dialog, DialogContent,  DialogActions } from "@mui/material";
import MaterialTable from "@material-table/core";
import { useNavigate } from "react-router-dom";
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import dayjs from 'dayjs';
export default function DisplayAllTime(){
    const classes = useStyles();
    const navigate=useNavigate();
    const [timeId,setTimeId]=useState('')
    const [times,setTimes]=useState([])
    const [open, setOpen] = useState(false)
/***************************** */
const [statusLabel, setStatusLabel] = useState("Open");
const [status, setStatus] = useState('')
const [isChecked, setIsChecked] = useState(false);
const [timeOpen, setTimeOpen] = useState(() => dayjs() || null);
const [timeClose, setTimeClose] = useState(() => dayjs() || null);
const [restaurantId, setRestaurantId] = useState('')
const [error, setError] = useState({})


const handleError = (label, errorMessage) => {
    setError((prev) => ({ ...prev, [label]: errorMessage }))
  }

  const validate = () => {
    var err = false;
  
    if (restaurantId.length === 0) {
      handleError('restaurantId', 'Restaurant Id Should Not Be Blank...');
      err = true;
    }
  
    if (statusLabel === "Open") {
      if (!timeOpen || !timeOpen.isValid()) {
        handleError('timeOpen', 'Time Open Should Not Be Blank...');
        err = true;
      }
  
      if (!timeClose || !timeClose.isValid()) {
        handleError('timeClose', 'Time Close Should Not Be Blank...');
        err = true;
      }
    }
  
    return err;
  };




const handleStatusChange = () => {
    setIsChecked((prev) => {
      const newValue = !prev;
      setStatusLabel(newValue ? "Close" : "Open");
      setStatus(newValue ? "Close" : "Open"); 

    
      if (newValue) {
        // When status is "Close", set timeOpen and timeClose to null
        setTimeOpen(null);
        setTimeClose(null);
      } else {
        // When status is "Open", set timeOpen and timeClose to the current time
        setTimeOpen(dayjs());
        setTimeClose(dayjs());
      }
      return newValue;
    });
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

            var body = { "timeid": timeId }

            var response = await postData('time/delete_time_data', body)
            if (response.status) {
                fetchAllTime()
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
            Swal.fire("Time are not delete", "", "info");
        }
    });
}

  const handleSubmit = async () => {
    var err = validate();
    if (!err) {
      const body = {
        "restaurantid": restaurantId,
        "status": statusLabel,
         "timeopen": timeOpen && timeOpen.isValid() ? timeOpen.format('HH:mm') : null,
         "timeclose": timeClose && timeClose.isValid() ? timeClose.format('HH:mm') : null,
         "createdat": new Date(),
        "updatedat": new Date(),
        "timeid":timeId,
      };
  
      const response = await postData('time/edit_time_data', body);
  
      if (response.status) {
        Swal.fire({
          icon: "success",
          title: response.message,
          showConfirmButton: false,
          timer: 3000,
          toast: true,
        });
        
      } else {
        Swal.fire({
          icon: "error",
          title: response.message,
          showConfirmButton: false,
          timer: 3000,
          toast: true,
        });
      }
    }
    setOpen(false)
    fetchAllTime()
  };



  const IOSSwitch = styled((props) => (
    <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
  ))(() => ({
    width: 42,
    height: 26,
    padding: 0,
    '& .MuiSwitch-switchBase': {
      padding: 0,
      margin: 2,
      transition: '300ms',
      '&.Mui-checked': {
        transform: 'translateX(16px)',
        color: '#fff',
        '& + .MuiSwitch-track': {
          backgroundColor: '#65C466',
          opacity: 1,
          border: 0,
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
        color: '#ccc',
      },
      '&.Mui-disabled + .MuiSwitch-track': {
        opacity: 0.7,
      },
    },
    '& .MuiSwitch-thumb': {
      boxSizing: 'border-box',
      width: 22,
      height: 22,
    },
    '& .MuiSwitch-track': {
      borderRadius: 13,
      backgroundColor: '#E9E9EA',
      opacity: 1,
      transition: 'background-color 500ms',
    },
  }));
/******************************* */

  const handleClose = () => {
    setOpen(false)
}
const openDialog=(rowData)=>{
  console.log("Row Data Status:", rowData.status);
setOpen(true)
setRestaurantId(rowData.restaurantid)
setStatus(rowData.status)

const checked = rowData.status === "Close"; // Fix: should be true when status is "Close"
console.log("Setting isChecked:", checked);

setIsChecked(checked);
setStatusLabel(checked ? "Close" : "Open"); // Update the label state
setTimeId(rowData.timeid)
setTimeOpen(rowData.timeopen ? dayjs(rowData.timeopen, "HH:mm") : null);
setTimeClose(rowData.timeclose ? dayjs(rowData.timeclose, "HH:mm") : null);


}


const displayTimeDetails=()=>{
return (
    <div>
        <Dialog open={open}
        onClose={handleClose}>
<DialogContent>
     <div >
            <div >
              <TitleBar title="Edit Time" />
              <Grid2 container spacing={2}>
      
                <Grid2 item size={{ xs: 12 }}>
                <TextField onFocus={() => handleError('restaurantId', '')} error={error.restaurantId} helperText={error.restaurantId} value={restaurantId} onChange={(e) => setRestaurantId(e.target.value)} fullWidth label='Restaurant Id' />
                </Grid2>
    
              
    
                <Grid2 item size={{ xs: 12 }}>
    
    <FormControl>
      <FormLabel id="demo-row-radio-buttons-group-label" >Status</FormLabel>
    
      <FormControlLabel
        control={<IOSSwitch sx={{ m: 1 }} checked={isChecked} onChange={handleStatusChange} value={status} />}
        label={statusLabel}
    
    
      />
    
    
    </FormControl>
    </Grid2>
    
  
  <Grid2 item size={{ xs: 6}}>
  <label>Time Open</label> 
  <LocalizationProvider dateAdapter={AdapterDayjs}>
  <DemoContainer components={['TimePicker']}>
            <TimePicker
              onFocus={() => handleError('timeOpen', '')} 
              error={Boolean(error.timeOpen)}
              helperText={error.timeOpen}
              type="time"
              label="Time Open"
              value={timeOpen ? dayjs(timeOpen, "HH:mm") : null}             
               onChange={(newValue) => setTimeOpen(newValue)}
              fullWidth
              disabled={isChecked} // Disable when status is "Close"
            />
          </DemoContainer>
            </LocalizationProvider>
          </Grid2>
           
             <Grid2 item size={{ xs: 6 }}>
                  <label>Time Close</label> 
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DemoContainer components={['TimePicker']}>     
                  
                    <TimePicker
                      onFocus={() => handleError('timeClose', '')}
                      error={Boolean(error.timeClose)}
                      helperText={error.timeClose}
                      type="time"
                      value={timeClose ? dayjs(timeClose, "HH:mm") : null}
                      label="Time Close" 
                      onChange={(newValue) => setTimeClose(newValue)}
                      fullWidth
                      disabled={isChecked} // Disable when status is "Close"
                    />
                     </DemoContainer>
                     </LocalizationProvider>
                  </Grid2>
    
    
            <Grid2 item size={{ xs: 6 }}>
                <Button
                  fullWidth onClick={handleSubmit} variant='contained'>
                  Submit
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



const fetchAllTime = async () => {
    var res = await getData('time/display_all')
    setTimes(res.data)
}

useEffect(function () { fetchAllTime() }, [])

    function displayAll(){
        return (
            <MaterialTable
                title='List of Time'
                columns={[{ title: "Time Id", field: "timeid" }, 
                    { title: "Restaurant Name", field: "restaurantname" },
                    { title: "Status", field: "status" },
                    { title: "Time Open", field: "timeopen" },
                    { title: "Time Close", field: "timeclose" },

               
                
                            ]}
                data={times}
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
                      onClick: (event, rowData) =>  navigate('/restaurantdashboard/timeinterface')
                    }
                ]}
    
    
    
            />
        );
    }



    return (<div className={classes.class1}>
        <div className={classes.display_box}>
            {displayAll()}
            {displayTimeDetails()}
            
        </div>
    </div>

    )



}
