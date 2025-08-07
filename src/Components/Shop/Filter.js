import React from 'react'
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import './Filter.css'

function valuetext(value) {
  return `${value}°C`;
}

function Filter() {
  const [value, setValue] = React.useState([0, 100]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <>
    <div className='filter'>
      <h3 className='title'>Filter:</h3>
      <Box sx={{ width: 300 }}>
        <Slider
          getAriaLabel={() => 'Temperature range'}
          value={value}
          onChange={handleChange}
          valueLabelDisplay="auto"
          getAriaValueText={valuetext}
          sx={{
            color: '#ff0000'
          }}
        />
      </Box>
      <p>Price:20$-100$</p>
      <button className='btn filter-btn'>Filter</button>
    </div>
    </>
  )
}

export default Filter
