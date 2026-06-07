
import React from 'react';
import RequireAuth from '@/commons/auth/RequireAuth'
import TablePreOrderPage from './containers/TablePreOrderPage'
import DetailPreOrderPage from './containers/DetailPreOrderPage'
import AddPreOrderPage from './containers/AddPreOrderPage'
import EditPreOrderPage from './containers/EditPreOrderPage'

const preOrderRoutes = [
{
    path: "/preorder",
    element: (
      <RequireAuth>
        <TablePreOrderPage />
      </RequireAuth>
    ),
  }
,
{
    path: "/preorder/add",
    element: (
      <RequireAuth>
        <AddPreOrderPage />
      </RequireAuth>
    ),
  }
,
{
    path: "/preorder/:id_preorder/edit",
    element: (
      <RequireAuth permissionNeeded="administrator">
        <EditPreOrderPage />
      </RequireAuth>
    ),
  }
,
{
    path: "/preorder/:id_preorder",
    element: (
      <RequireAuth>
        <DetailPreOrderPage />
      </RequireAuth>
    ),
  }

]

export default preOrderRoutes
