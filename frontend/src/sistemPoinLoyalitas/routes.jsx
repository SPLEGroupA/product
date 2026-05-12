
import React from 'react';
import TableAkunWithPoinPage from './containers/TableAkunWithPoinPage'
import RedeemPoinPage from './containers/RedeemPoinPage'

const sistemPoinLoyalitasRoutes = [
{ 
    path: "/sistempoinloyalitas",
    element: <TableAkunWithPoinPage />,
  }	
,
{ 
    path: "/sistempoinloyalitas/redeem",
    element: <RedeemPoinPage />,
  }	

]

export default sistemPoinLoyalitasRoutes
