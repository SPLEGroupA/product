
import React from 'react';
import TableProdukPreOwnedPage from './containers/TableProdukPreOwnedPage'
import AddProdukPreOwnedPage from './containers/AddProdukPreOwnedPage'

const katalogProdukPreOwnedRoutes = [
{ 
    path: "/katalogprodukpreowned",
    element: <TableProdukPreOwnedPage />,
  }	
,
{ 
    path: "/katalogprodukpreowned/add",
    element: <AddProdukPreOwnedPage />,
  }	

]

export default katalogProdukPreOwnedRoutes
