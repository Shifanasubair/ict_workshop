import { Button } from '@mui/material'
import React, { useState } from 'react'

const Buttons = () => {
    var [b,setb]=useState()
    const b1 = () => {
        setb("React")
    }
    const b2 = () => {
        setb("Angular")
    }
    const b3 = () => {
        setb("Node")
    }
    
  return (
      <div>
          <h1>Welcome {b}</h1>
          <Button variant='outlined' onClick={b1}>REACT</Button>
          <Button variant='outlined' onClick={b2}>ANGULAR</Button>
          <Button variant='outlined' onClick={b3}>NODE</Button>

    </div>
  )
}

export default Buttons