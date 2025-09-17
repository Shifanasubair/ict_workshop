import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const StateBasics = () => {

    var [a, seta] = useState("shifana")
    var [b, setb] = useState()

    const changeName = (e) => {
        console.log(e.target.value)
        seta(e.target.value)
    }

    const SubName = (e) => {
        setb(a)
    }

  return (
      <div>
          <h1>welcome {b}</h1>
          <TextField variant='outlined' onChange={changeName} />
          <br />     <br />
          <Button variant='contained' onClick={SubName}>SUBMIT</Button>
          </div>
  )
}

export default StateBasics