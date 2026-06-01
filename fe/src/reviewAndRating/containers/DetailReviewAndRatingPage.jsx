import React, { useContext, useEffect, useState } from "react";
import * as Layouts from "@/commons/layouts";
import { HeaderContext } from "@/commons/components";
import { useParams } from "@/commons/hooks/useParams";
import DetailReviewAndRating from "../components/DetailReviewAndRating";
import getDetailReviewAndRating from "../services/getDetailReviewAndRating";

const DetailReviewAndRatingPage = () => {
  const { setTitle } = useContext(HeaderContext);
  const { id_review } = useParams();
  const [detailReviewAndRating, setDetailReviewAndRating] = useState();
  const [isLoading, setIsLoading] = useState({ detailReviewAndRating: false });

  useEffect(() => setTitle("Detail Review"), [setTitle]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading((prev) => ({ ...prev, detailReviewAndRating: true }));
        const response = await getDetailReviewAndRating({ id_review });
        setDetailReviewAndRating(response?.data?.data);
      } finally {
        setIsLoading((prev) => ({ ...prev, detailReviewAndRating: false }));
      }
    };
    fetchData();
  }, [id_review]);

  return (
    <Layouts.ViewContainerLayout isLoading={isLoading.detailReviewAndRating}>
      <DetailReviewAndRating data={{ ...detailReviewAndRating }} />
    </Layouts.ViewContainerLayout>
  );
};

export default DetailReviewAndRatingPage;
