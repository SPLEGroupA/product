
import React from 'react';
import TablePembayaranEWalletPage from './containers/TablePembayaranEWalletPage'
import AddPembayaranEWalletPage from './containers/AddPembayaranEWalletPage'

const pembayaranEWalletRoutes = [
{ 
    path: "/pembayaran-ewallet",
    element: <TablePembayaranEWalletPage />,
  }	
,
{ 
    path: "/pembayaran-ewallet/add",
    element: <AddPembayaranEWalletPage />,
  }	

]

export default pembayaranEWalletRoutes
