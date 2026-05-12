
import React from 'react';
import TableAkunWithMembershipPage from './containers/TableAkunWithMembershipPage'
import AddAkunWithMembershipPage from './containers/AddAkunWithMembershipPage'

const sistemMembershipRoutes = [
{ 
    path: "/sistemmembership",
    element: <TableAkunWithMembershipPage />,
  }	
,
{ 
    path: "/sistemmembership/add",
    element: <AddAkunWithMembershipPage />,
  }	

]

export default sistemMembershipRoutes
