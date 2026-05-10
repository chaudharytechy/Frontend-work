import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import MenuIcon from '@mui/icons-material/Menu';

function Header({ open, setOpen }) {
  return (
    <AppBar
      position="fixed"
      sx={{
        width: open ? `calc(100% - 240px)` : '100%',
        ml: open ? '240px' : 0,
        transition: '0.3s'
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          edge="start"
          onClick={() => setOpen(!open)}
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6">
          Dashboard
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default Header;