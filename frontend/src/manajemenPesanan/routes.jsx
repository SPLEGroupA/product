
import React from 'react';
import TablePesananPage from './containers/TablePesananPage'
import DetailPesananPage from './containers/DetailPesananPage'

const manajemenPesananRoutes = [
{ 
    path: "/manajemenpesanan",
    element: <TablePesananPage />,
  }	
,
{ 
    path: "/manajemenpesanan/:id_pesanan",
    element: <DetailPesananPage />,
  }	

]

export default manajemenPesananRoutes
