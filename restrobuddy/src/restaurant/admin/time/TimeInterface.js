import { Button,Grid2,TextField,FormControl,FormLabel,FormControlLabel } from "@mui/material";
import styled from "styled-components";
import { postData } from "../../../services/FetchNodeServices";
import Swal from "sweetalert2";
import TitleBar from "../../components/TitleBar";
import { useStyles } from "./TimeInterfaceCss";
import { useState } from "react";
import Switch from '@mui/material/Switch';
import * as React from 'react';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import dayjs from 'dayjs';


export default function TimeInterface(){
    const classes=useStyles()
    const [statusLabel, setStatusLabel] = useState("Open");
    const [status, setStatus] = useState('')
    const [isChecked, setIsChecked] = useState(false);
    const [timeOpen, setTimeOpen] = useState(null);
    const [timeClose, setTimeClose] = useState(null);
        var ADMIN=JSON.parse(localStorage.getItem('ADMIN'))
const [restaurantId, setRestaurantId] = useState(ADMIN.restaurantid)    
    const [error, setError] = useState({})
    const handleError = (label, errorMessage) => {
        setError((prev) => ({ ...prev, [label]: errorMessage }))
      }
    
      const validate = () => {
        let err = false;
  const newError = {};
    
        if (restaurantId.length === 0) {
          newError.restaurantId = 'Restaurant Id Should Not Be Blank...';          err = true
    
        }

        if (statusLabel === "Open") {
          if (!timeOpen || !timeOpen.isValid()) {
            newError.timeOpen = 'Time Open Should Not Be Blank...';
            err = true;
          }
    
          if (!timeClose || !timeClose.isValid()) {
            newError.timeClose = 'Time Close Should Not Be Blank...';
            err = true;
          }
        }
        setError(newError);
    
    
        return err
      }




    const handleStatusChange = () => {
        setIsChecked((prev) => {
          const newValue = !prev;
          setStatusLabel(newValue ? "Close" : "Open");
          if (newValue) {
            setTimeOpen(null);
            setTimeClose(null);
          } else {
            setTimeOpen(dayjs());
            setTimeClose(dayjs());
          }
          return newValue;
        });
      }

      const handleReset = async () => {
      //  setRestaurantId('')
        setStatusLabel('Open');
        setIsChecked(false);
       setTimeClose(null)
       setTimeOpen(null)
       setError({});
        
      }

      const handleSubmit = async () => {
        var err = validate();
        if (!err) {
          const body = {
            restaurantid: restaurantId,
            status: statusLabel,
            timeopen: timeOpen && timeOpen.isValid() ? timeOpen.format('HH:mm a') : null,          
            timeclose: timeClose && timeClose.isValid() ? timeClose.format('HH:mm a') : null,
            createdat: new Date(),
            updatedat: new Date(),
          };
      
          const response = await postData('time/submit_time', body);
      
          if (response.status) {
            Swal.fire({
              icon: "success",
              title: response.message,
              showConfirmButton: false,
              timer: 3000,
              toast: true,
            });
            handleReset();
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
          backgroundColor: '#65c466',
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
      width: 28,
      height: 25,
    },
    '& .MuiSwitch-track': {
      borderRadius: 13,
      backgroundColor: '#E9E9EA',
      opacity: 1,
      transition: 'background-color 500ms',
    
    },
  }));

    
      
    return(
        <div className={classes.class1}>
        <div className={classes.class2}>
          <TitleBar title="Restaurant Time" url={'/admindashboard/displayalltime'} />
          <Grid2 container spacing={2}>
  
            <Grid2 item size={{ xs: 12 }}>
            <TextField onFocus={() => handleError('restaurantId', '')} error={!!error.restaurantId} helperText={error.restaurantId} value={restaurantId} onChange={(e) => setRestaurantId(e.target.value)} fullWidth label='Restaurant Id' />
            </Grid2>

          

            <Grid2 item size={{ xs: 12 }}>

<FormControl>
  <FormLabel id="demo-row-radio-buttons-group-label" >Status</FormLabel>

  <FormControlLabel
    control={<IOSSwitch sx={{ m: 1 }} checked={!isChecked} onChange={handleStatusChange} value={status} />}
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
            error={!!error.timeOpen} // Convert to boolean          
            helperText={error.timeOpen}
            label="Time Open"
            value={timeOpen}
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
            error={!!error.timeClose} // Convert to boolean            
            helperText={error.timeClose}
            value={timeClose}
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
              fullWidth onClick={handleReset} variant='contained'>
              Reset
            </Button>
          </Grid2>


            </Grid2>
            </div>
            </div>

    )
}