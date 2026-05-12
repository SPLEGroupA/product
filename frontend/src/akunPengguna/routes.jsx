
import React from 'react';
import TableAkunPage from './containers/TableAkunPage'
import AddAkunPage from './containers/AddAkunPage'

const akunPenggunaRoutes = [
{ 
    path: "/akunpengguna",
    element: <TableAkunPage />,
  }	
,
{ 
    path: "/akunpengguna/add",
    element: <AddAkunPage />,
  }	

]

export default akunPenggunaRoutes
