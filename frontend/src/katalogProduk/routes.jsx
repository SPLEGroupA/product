
import React from 'react';
import TableProdukPage from './containers/TableProdukPage'
import AddProdukPage from './containers/AddProdukPage'

const katalogProdukRoutes = [
{ 
    path: "/katalogproduk",
    element: <TableProdukPage />,
  }	
,
{ 
    path: "/katalogproduk/add",
    element: <AddProdukPage />,
  }	

]

export default katalogProdukRoutes
