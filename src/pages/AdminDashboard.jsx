import React from 'react'
import { Drawer, IconButton } from '@mui/material';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import HomeIcon from '@mui/icons-material/Home';
import MenuIcon from '@mui/icons-material/Menu';
import SettingsIcon from '@mui/icons-material/Settings';
import PaymentsIcon from '@mui/icons-material/Payments';
import MailIcon from '@mui/icons-material/Mail';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PeopleIcon from '@mui/icons-material/People';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import GroupsIcon from '@mui/icons-material/Groups';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';


const AdminDashboard = () => {
  const [open, setOpen] = React.useState(false);

  const columns = [
    {
      id: 'name',
      label: 'Name',
      minWidth: 170
    },
    {
      id: 'code',
      label: 'ISO\u00a0Code',
      minWidth: 100
    },
    {
      id: 'population',
      label: 'Population',
      minWidth: 170,
      align: 'right',
      format: (value) => value.toLocaleString('en-US'),
    },
    {
      id: 'size',
      label: 'Size\u00a0(km\u00b2)',
      minWidth: 170,
      align: 'right',
      format: (value) => value.toLocaleString('en-US'),
    },
    {
      id: 'density',
      label: 'Density',
      minWidth: 170,
      align: 'right',
      format: (value) => value.toFixed(2),
    },
  ];



  function createData(name, code, population, size) {
    const density = population / size;
    return { name, code, population, size, density };
  }

  const rows = [
    createData('India', 'IN', 1324171354, 3287263),
    createData('China', 'CN', 1403500365, 9596961),
    createData('Italy', 'IT', 60483973, 301340),
    createData('United States', 'US', 327167434, 9833520),
    createData('Canada', 'CA', 37602103, 9984670),
    createData('Australia', 'AU', 25475400, 7692024),
    createData('Germany', 'DE', 83019200, 357578),
    createData('Ireland', 'IE', 4857000, 70273),
    createData('Mexico', 'MX', 126577691, 1972550),
    createData('Japan', 'JP', 126317000, 377973),
    createData('France', 'FR', 67022000, 640679),
    createData('United Kingdom', 'GB', 67545757, 242495),
    createData('Russia', 'RU', 146793744, 17098246),
    createData('Nigeria', 'NG', 200962417, 923768),
    createData('Brazil', 'BR', 210147125, 8515767),
  ];


  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  return (
    <div>
      {/* drawer */}
      <IconButton onClick={() => setOpen(true)}>
        <MenuIcon />
      </IconButton>

      <Drawer anchor='left' open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 240 }} role="presentation">
          <List>
            <ListItemButton onClick={() => setOpen(false)}>
              <ListItemIcon><HomeIcon /></ListItemIcon>
              <ListItemText primary="Home" />
            </ListItemButton>

            <ListItemButton onClick={() => setOpen(false)}>
              <ListItemIcon><MailIcon /></ListItemIcon>
              <ListItemText primary="Mails" />
            </ListItemButton>

            <ListItemButton onClick={() => setOpen(false)}>
              <ListItemIcon><PaymentsIcon /></ListItemIcon>
              <ListItemText primary="Payments" />
            </ListItemButton>

            <ListItemButton onClick={() => setOpen(false)}>
              <ListItemIcon><SettingsIcon /></ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItemButton>
          </List>
        </Box>
      </Drawer>

      {/* Menu*/}
      <div className='flex flex-row gap-6 width-full justify-center mt-10'>

        <Box sx={{ width: 240, height: 100, bgcolor: 'AccentColor', border: '1px solid #ccc', borderRadius: '10px', p: "2", m: 2, boxShadow: 3 }}>
          <PeopleIcon sx={{ fontSize: 25, color: 'blue', bgcolor: 'White', borderRadius: '15%', margin: 0.5 }} />
          <p className='text-white font-bold'>Total Bookings</p>
        </Box>

        <Box sx={{ width: 240, height: 100, bgcolor: 'AccentColor', border: '1px solid #ccc', borderRadius: '10px', p: "2", m: 2, boxShadow: 3 }}>
          <CalendarMonthIcon sx={{ fontSize: 25, color: 'blue', bgcolor: 'white', borderRadius: '15%', margin: 0.5 }} />
          <p className='text-white font-bold'>Publish Events</p>
        </Box>

        <Box sx={{ width: 240, height: 100, bgcolor: 'AccentColor', border: '1px solid #ccc', borderRadius: '10px', p: "2", m: 2, boxShadow: 3 }}>
          <ConfirmationNumberIcon sx={{ fontSize: 25, color: 'blue', bgcolor: 'White', borderRadius: '15%', margin: 0.5 }} />
          <p className='text-white font-bold'>Tickets Sold</p>
        </Box>

        <Box sx={{ width: 240, height: 100, bgcolor: 'AccentColor', border: '1px solid #ccc', borderRadius: '10px', p: "2", m: 2, boxShadow: 3 }}>
          <AttachMoneyIcon sx={{ fontSize: 25, color: 'blue', bgcolor: 'White', borderRadius: '15%', margin: 0.5 }} />
          <p className='text-white font-bold '>Revenue</p>
        </Box>

        <Box sx={{ width: 240, height: 100, bgcolor: 'AccentColor', border: '1px solid #ccc', borderRadius: '10px', p: "2", m: 2, boxShadow: 3 }}>
          <GroupsIcon sx={{ fontSize: 25, color: 'blue', bgcolor: 'White', borderRadius: '15%', margin: 0.5 }} />
          <p className='text-white font-bold '>Total Registration</p>
        </Box>
      </div>


      <div className='flex'>
        {/* Ticket Details table */}

        <Paper sx={{ width: '50%', overflow: 'hidden', m: 2, bgcolor: 'accent' }}>
          <TableContainer sx={{ maxHeight: 440 }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  {columns.map((column) => (
                    <TableCell
                      key={column.id}
                      align={column.align}
                      style={{ minWidth: column.minWidth }}
                    >
                      {column.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row) => {
                    return (
                      <TableRow hover key={row.code}>
                        {columns.map((column) => {
                          const value = row[column.id];
                          return (
                            <TableCell
                              key={column.id}
                              component={column.id === 'name' ? 'th' : 'td'}
                              scope={column.id === 'name' ? 'row' : undefined}
                              align={column.align}
                            >
                              {column.format && typeof value === 'number'
                                ? column.format(value)
                                : value}
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </TableContainer>
          {/* <TablePagination
          rowsPerPageOptions={[10, 25, 100]}
          component="div"
          count={rows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        /> */}
        </Paper>

        {/* Acceptance Table */}

        <Paper sx={{ width: '50%', overflow: 'hidden', m: 2, bgcolor: 'accent' }}>
          <TableContainer sx={{ maxHeight: 440 }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  {columns.map((column) => (
                    <TableCell
                      key={column.id}
                      align={column.align}
                      style={{ minWidth: column.minWidth }}
                    >
                      {column.label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row) => {
                    return (
                      <TableRow hover key={row.code}>
                        {columns.map((column) => {
                          const value = row[column.id];
                          return (
                            <TableCell
                              key={column.id}
                              component={column.id === 'name' ? 'th' : 'td'}
                              scope={column.id === 'name' ? 'row' : undefined}
                              align={column.align}
                            >
                              {column.format && typeof value === 'number'
                                ? column.format(value)
                                : value}
                            </TableCell>
                          );
                        })}
                      </TableRow>
                    );
                  })}
              </TableBody>
            </Table>
          </TableContainer>
          {/* <TablePagination
          rowsPerPageOptions={[10, 25, 100]}
          component="div"
          count={rows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        /> */}
        </Paper>


      </div>


    </div>

  )
}

export default AdminDashboard

