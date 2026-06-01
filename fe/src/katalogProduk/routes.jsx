
import React from 'react';
import RequireAuth from '@/commons/auth/RequireAuth'
import TableKatalogProdukPage from './containers/TableKatalogProdukPage'
import DetailKatalogProdukPage from './containers/DetailKatalogProdukPage'
import AddKatalogProdukPage from './containers/AddKatalogProdukPage'
import EditKatalogProdukPage from './containers/EditKatalogProdukPage'

const katalogProdukRoutes = [
{
    path: "/katalogproduk",
    element: <TableKatalogProdukPage />,
  }
,
{
    path: "/katalogproduk/add",
    element: (
      <RequireAuth permissionNeeded="administrator">
        <AddKatalogProdukPage />
      </RequireAuth>
    ),
  }
,
{
    path: "/katalogproduk/:id_katalogproduk/edit",
    element: (
      <RequireAuth permissionNeeded="administrator">
        <EditKatalogProdukPage />
      </RequireAuth>
    ),
  }
,
{ 
    path: "/katalogproduk/:id_katalogproduk",
    element: <DetailKatalogProdukPage />,
  }	

]

export default katalogProdukRoutes
