
import React from 'react';
import RequireAuth from '@/commons/auth/RequireAuth'
import TableKatalogProdukEksklusifPage from './containers/TableKatalogProdukEksklusifPage'
import DetailKatalogProdukEksklusifPage from './containers/DetailKatalogProdukEksklusifPage'
import AddKatalogProdukEksklusifPage from './containers/AddKatalogProdukEksklusifPage'
import EditKatalogProdukEksklusifPage from './containers/EditKatalogProdukEksklusifPage'

const katalogProdukEksklusifRoutes = [
{ 
    path: "/katalogprodukeksklusif",
    element: <TableKatalogProdukEksklusifPage />,
  }	
,
{ 
    path: "/katalogprodukeksklusif/:id_katalogproduk",
    element: <DetailKatalogProdukEksklusifPage />,
  }	
,
{
    path: "/katalogprodukeksklusif/add",
    element: (
      <RequireAuth permissionNeeded="administrator">
        <AddKatalogProdukEksklusifPage />
      </RequireAuth>
    ),
  }
,
{
    path: "/katalogprodukeksklusif/:id_katalogproduk/edit",
    element: (
      <RequireAuth permissionNeeded="administrator">
        <EditKatalogProdukEksklusifPage />
      </RequireAuth>
    ),
  }

]

export default katalogProdukEksklusifRoutes
