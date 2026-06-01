import React, { useEffect, useState } from "react";
import * as Layouts from "@/commons/layouts";
import { useParams } from "@/commons/hooks/useParams";
import FormEditReviewAndRating from "../components/FormEditReviewAndRating";
import getReviewAndRatingData from "../services/getReviewAndRatingData";

const EditReviewAndRatingPage = () => {
  const { id_review } = useParams();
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

  return (
    <Layouts.ViewContainerLayout isLoading={isLoading.editReviewAndRating}>
      {reviewAndRatingData && <FormEditReviewAndRating reviewAndRatingData={reviewAndRatingData} />}
    </Layouts.ViewContainerLayout>
  );
};

export default EditReviewAndRatingPage;
