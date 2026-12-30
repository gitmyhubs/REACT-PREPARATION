import Box from '@mui/material/Box';
import type { GridColDef } from '@mui/x-data-grid';
import { DataGrid } from '@mui/x-data-grid';

import { useEffect, useState } from 'react';
import type { User } from '../../data/users';
import { users } from '../../data/users';
const columns: GridColDef<User>[] = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'firstName', headerName: 'First name', width: 150, editable: true },
  { field: 'lastName', headerName: 'Last name', width: 150, editable: true },
  {
    field: 'fullName',
    headerName: 'Full name',
    rowHeader: true,
    description: 'This column has a value getter and is not sortable.',
    sortable: false,
    width: 160,
    valueGetter: (_value, row) =>
      `${row.firstName || ''} ${row.lastName || ''}`,
  },
  { field: 'email', headerName: 'Email', width: 220 },
  { field: 'role', headerName: 'Role', width: 110 },
  { field: 'status', headerName: 'Status', width: 110 },
  { field: 'joinedDate', headerName: 'Joined date', width: 130 },
  { field: 'action', headerName: 'Action', width: 130 },
];

export default function UserManagement() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  });
  return (
    <>
      <Box sx={{ height: 590, width: '100%' }}>
        <DataGrid
          rows={users}
          columns={columns}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 10 },
            },
          }}
          pageSizeOptions={[10]}
          checkboxSelection
          disableRowSelectionOnClick
          loading={loading}
          slotProps={{
            loadingOverlay: {
              variant: 'skeleton',
              noRowsVariant: 'skeleton',
            },
          }}
        />
      </Box>
    </>
  );
}
