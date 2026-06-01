
import React from 'react';
import RequireAuth from '@/commons/auth/RequireAuth'
import TableKatalogProdukPreOwnedPage from './containers/TableKatalogProdukPreOwnedPage'
import DetailKatalogProdukPreOwnedPage from './containers/DetailKatalogProdukPreOwnedPage'
import AddKatalogProdukPreOwnedPage from './containers/AddKatalogProdukPreOwnedPage'
import EditKatalogProdukPreOwnedPage from './containers/EditKatalogProdukPreOwnedPage'

const katalogProdukPreOwnedRoutes = [
{ 
    path: "/katalogprodukpreowned",
    element: <TableKatalogProdukPreOwnedPage />,
  }	
,
{ 
    path: "/katalogprodukpreowned/:id_katalogproduk",
    element: <DetailKatalogProdukPreOwnedPage />,
  }	
,
{
    path: "/katalogprodukpreowned/add",
    element: (
      <RequireAuth permissionNeeded="administrator">
        <AddKatalogProdukPreOwnedPage />
      </RequireAuth>
    ),
  }
,
{
    path: "/katalogprodukpreowned/:id_katalogproduk/edit",
    element: (
      <RequireAuth permissionNeeded="administrator">
        <EditKatalogProdukPreOwnedPage />
      </RequireAuth>
    ),
  }

]

export default katalogProdukPreOwnedRoutes
