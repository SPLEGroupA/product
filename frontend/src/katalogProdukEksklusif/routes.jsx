
import React from 'react';
import TableProdukEksklusifPage from './containers/TableProdukEksklusifPage'
import AddProdukEksklusifPage from './containers/AddProdukEksklusifPage'

const katalogProdukEksklusifRoutes = [
{ 
    path: "/katalogprodukeksklusif",
    element: <TableProdukEksklusifPage />,
  }	
,
{ 
    path: "/katalogprodukeksklusif/add",
    element: <AddProdukEksklusifPage />,
  }	

]

export default katalogProdukEksklusifRoutes
