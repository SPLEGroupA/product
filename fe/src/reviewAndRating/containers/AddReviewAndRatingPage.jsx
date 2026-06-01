import React, { useContext, useEffect } from "react";
import * as Layouts from "@/commons/layouts";
import { HeaderContext } from "@/commons/components";
import FormAddReviewAndRating from "../components/FormAddReviewAndRating";

const AddReviewAndRatingPage = () => {
  const { setTitle } = useContext(HeaderContext);
  useEffect(() => setTitle("Tambah Review"), [setTitle]);
  return (
    <Layouts.ViewContainerLayout>
      <FormAddReviewAndRating />
    </Layouts.ViewContainerLayout>
  );
};

export default AddReviewAndRatingPage;
