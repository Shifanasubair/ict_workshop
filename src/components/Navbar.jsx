import React from 'react'
import { AppBar, Toolbar, IconButton, Button } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <>
      <AppBar position="fixed">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>

          <h3 style={{ flexGrow: 1 }}>myapp</h3>

          <Link to="/login" style={{ textDecoration: 'none' }}>
            <Button variant="contained">Login</Button>
          </Link>
          &nbsp;

          <Link to="/signup">
            <Button variant="contained">Signup</Button>
          </Link>

          <Link to="/table">
            <Button variant='contained'>Table</Button>
          </Link>
  
          <Link to="/basics">
            <Button variant="contained">Basics</Button>
          </Link>

          <Link to="/count">
            <Button variant='contained'>Counter</Button>
          </Link>
          
          <Link to="/btns">
            <Button variant='contained'>Buttons</Button>
          </Link>

          <Link to="/products">
            <Button variant='contained'>Products</Button>
          </Link>

        </Toolbar>
      </AppBar>

      <Toolbar />
    </>
  )
}

export default Navbar
