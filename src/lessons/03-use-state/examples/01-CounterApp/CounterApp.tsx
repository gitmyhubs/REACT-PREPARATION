import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Typography,
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import { useState } from 'react';

export default function CounterApp() {
  const [counter, setCounter] = useState(0);

  function increase() {
    setCounter(counter + 1);
  }
  function decrease() {
    setCounter(counter - 1);
  }
  function reset() {
    setCounter(0);
  }
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mt: 5,
        }}
      >
        <Card
          elevation={5}
          sx={{
            width: 350,
            textAlign: 'center',
            borderRadius: 3,
          }}
        >
          <CardContent>
            <Typography
              variant='h4'
              color='primary'
              sx={{ fontWeight: 'bold' }}
            >
              Counter App
            </Typography>

            <Typography
              variant='h2'
              sx={{
                fontWeight: 'bold',
                my: 3,
              }}
            >
              {counter}
            </Typography>
          </CardContent>

          <CardActions sx={{ justifyContent: 'center', gap: 1, pb: 3 }}>
            <Button
              onClick={increase}
              variant='contained'
              color='success'
              startIcon={<AddIcon />}
            >
              Increase
            </Button>
            <Button
              onClick={decrease}
              variant='contained'
              color='error'
              startIcon={<RemoveIcon />}
            >
              Decrease
            </Button>
          </CardActions>

          <Box sx={{ pb: 3 }}>
            <Button
              onClick={reset}
              variant='outlined'
              color='primary'
              startIcon={<RestartAltIcon />}
            >
              Reset Counter
            </Button>
          </Box>
        </Card>
      </Box>
    </>
  );
}
