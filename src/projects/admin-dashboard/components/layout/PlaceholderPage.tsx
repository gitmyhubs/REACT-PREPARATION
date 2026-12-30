import { Typography } from '@mui/material';

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <>
      <Typography variant='h5' sx={{ fontWeight: 'bold', mb: 1 }}>
        {title}
      </Typography>
      <Typography color='text.secondary'>
        Welcome to the {title} page.
      </Typography>
    </>
  );
}
