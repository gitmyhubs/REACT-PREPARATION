import { Visibility, VisibilityOff } from '@mui/icons-material';
import { Button, IconButton, InputAdornment } from '@mui/material';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { useState } from 'react';

export default function ShowHidePassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordOne, setShowPasswordOne] = useState(false);
  const [showPasswordTwo, setShowPasswordTwo] = useState(false);
  return (
    <>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <h1>Implement Show/Hide Password with Basic</h1>
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder='Enter Password'
          style={{ width: '500px', height: '30px' }}
        />
        <button onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? 'Hide' : 'Show'}
        </button>
      </div>
      <br />
      <Box
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <h1>Implement Show/Hide Password with MUI</h1>
        <Box
          component='form'
          noValidate
          autoComplete='off'
          sx={{ width: 500, maxWidth: '100%' }}
        >
          <TextField
            fullWidth
            id='outlined-basic'
            label='Password'
            variant='outlined'
            type={showPasswordOne ? 'text' : 'password'}
          />
        </Box>
        <Button
          variant='outlined'
          type='button'
          onClick={() => setShowPasswordOne(!showPasswordOne)}
        >
          {showPasswordOne ? 'hide' : 'show'}
        </Button>
      </Box>
      <Box
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <h1>Implement Show/Hide Password with MUI Eye Button</h1>
        <Box
          component='form'
          noValidate
          autoComplete='off'
          sx={{ width: 500, maxWidth: '100%' }}
        >
          <TextField
            fullWidth
            id='outlined-basic'
            label='Password'
            variant='outlined'
            type={showPasswordTwo ? 'text' : 'password'}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position='end'>
                    <IconButton
                      onClick={() => setShowPasswordTwo(!showPasswordTwo)}
                      edge='end'
                      aria-label='toggle password visibility'
                    >
                      {showPasswordTwo ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
      </Box>
    </>
  );
}
