
import React from 'react';
import RequireAuth from '@/commons/auth/RequireAuth'
import TableWishlistPage from './containers/TableWishlistPage'
import DetailWishlistPage from './containers/DetailWishlistPage'
import AddWishlistPage from './containers/AddWishlistPage'
import EditWishlistPage from './containers/EditWishlistPage'

const wishlistRoutes = [
{
    path: "/wishlist",
    element: (
      <RequireAuth>
        <TableWishlistPage />
      </RequireAuth>
    ),
  }
,
{
    path: "/wishlist/add",
    element: (
      <RequireAuth>
        <AddWishlistPage />
      </RequireAuth>
    ),
  }
,
{
    path: "/wishlist/:id_wishlist/edit",
    element: (
      <RequireAuth permissionNeeded="administrator">
        <EditWishlistPage />
      </RequireAuth>
    ),
  }
,
{
    path: "/wishlist/:id_wishlist",
    element: (
      <RequireAuth>
        <DetailWishlistPage />
      </RequireAuth>
    ),
  }

]

export default wishlistRoutes
