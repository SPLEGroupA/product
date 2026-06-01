import React, { useEffect, useState } from "react";
import * as Layouts from "@/commons/layouts";
import { useParams } from "@/commons/hooks/useParams";
import { useAuth } from "@/commons/auth";
import FormEditReviewAndRating from "../components/FormEditReviewAndRating";
import getReviewAndRatingData from "../services/getReviewAndRatingData";

const EditReviewAndRatingPage = () => {
  const { id_review } = useParams();
  const { checkPermission, currentUser } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const [reviewAndRatingData, setReviewAndRatingData] = useState();
  const [isLoading, setIsLoading] = useState({ editReviewAndRating: false });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading((prev) => ({ ...prev, editReviewAndRating: true }));
        const response = await getReviewAndRatingData({ id_review });
        setReviewAndRatingData(response?.data?.data);
      } finally {
        setIsLoading((prev) => ({ ...prev, editReviewAndRating: false }));
      }
    };
    fetchData();
  }, [id_review]);

  const canManage = reviewAndRatingData && (isAdministrator || reviewAndRatingData.customer_email === currentUser?.email);

  return (
    <Layouts.ViewContainerLayout isLoading={isLoading.editReviewAndRating}>
      {canManage && <FormEditReviewAndRating reviewAndRatingData={reviewAndRatingData} />}
      {reviewAndRatingData && !canManage && (
        <div className="rounded-lg border border-white/60 bg-white/90 px-4 py-8 text-center font-medium text-slate-700 shadow-lg backdrop-blur">
          Kamu hanya bisa mengedit review milik akunmu sendiri.
        </div>
      )}
    </Layouts.ViewContainerLayout>
  );
};

export default EditReviewAndRatingPage;
