
import React from 'react';
import TableProdukWithRatingPage from './containers/TableProdukWithRatingPage'
import AddReviewPage from './containers/AddReviewPage'

const reviewDanRatingRoutes = [
{ 
    path: "/katalogproduk-rating",
    element: <TableProdukWithRatingPage />,
  }	
,
{ 
    path: "/katalogproduk-rating/review",
    element: <AddReviewPage />,
  }	

]

export default reviewDanRatingRoutes
