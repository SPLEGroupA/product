
import React from 'react';
import RequireAuth from '@/commons/auth/RequireAuth'
import TableReviewAndRatingPage from './containers/TableReviewAndRatingPage'
import DetailReviewAndRatingPage from './containers/DetailReviewAndRatingPage'
import AddReviewAndRatingPage from './containers/AddReviewAndRatingPage'
import EditReviewAndRatingPage from './containers/EditReviewAndRatingPage'

const reviewAndRatingRoutes = [
{
    path: "/reviewandrating",
    element: (
      <RequireAuth>
        <TableReviewAndRatingPage />
      </RequireAuth>
    ),
  }
,
{
    path: "/reviewandrating/add",
    element: (
      <RequireAuth>
        <AddReviewAndRatingPage />
      </RequireAuth>
    ),
  }
,
{
    path: "/reviewandrating/:id_review/edit",
    element: (
      <RequireAuth permissionNeeded="administrator">
        <EditReviewAndRatingPage />
      </RequireAuth>
    ),
  }
,
{
    path: "/reviewandrating/:id_review",
    element: (
      <RequireAuth>
        <DetailReviewAndRatingPage />
      </RequireAuth>
    ),
  }

]

export default reviewAndRatingRoutes
