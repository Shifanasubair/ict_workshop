import { TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div>
      <TextField label="userName" variant="outlined" /><br /><br />
      <TextField label="EmailId" variant="outlined" /><br /><br />
      <TextField label="Password" variant="standard" /><br /><br />
      <TextField label="Confirm Password" variant="standard" /><br /><br />
    <button>submit</button>
      
    </div>
  )
}

export default Signup