
import React from 'react';
import KeranjangPage from './containers/KeranjangPage'
import AddItemPage from './containers/AddItemPage'

const keranjangBelanjaRoutes = [
{ 
    path: "/keranjangbelanja",
    element: <KeranjangPage />,
  }	
,
{ 
    path: "/keranjangbelanja/add",
    element: <AddItemPage />,
  }	

]

export default keranjangBelanjaRoutes
