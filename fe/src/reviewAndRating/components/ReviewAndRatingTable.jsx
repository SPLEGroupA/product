import React from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "@/commons/components";
import { useAuth } from "@/commons/auth";
import { isMobile } from "@/commons/utils/responsive";
import * as Layouts from "@/commons/layouts";
import { FiExternalLink } from "react-icons/fi";

const ReviewAndRatingTable = ({ listReviewAndRating = [], productLookup = {} }) => {
  const { checkPermission, currentUser } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const navigate = useNavigate();
  const items = listReviewAndRating.map((item) => ({
    ...item,
    produk_display: (
      <Link to={`/katalogproduk/${item.produk_ref}`} className="inline-flex items-center gap-1.5 text-slate-900 hover:text-slate-700">
        <span>{productLookup[item.produk_ref] || item.produk_ref}</span>
        <FiExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
      </Link>
    ),
    rating_display: `${item.rating ?? "-"} / 5`,
  }));

  const detail = (item) => {
    if (isMobile()) navigate(`/reviewandrating/${item.id_review}`);
  };

  return (
    <Layouts.ListComponentTableLayout
      items={[items]}
      detail={detail}
      itemsAttrs={[
        { id: "idReview", label: "Id Review", featureName: "id_review", editable: false },
        { id: "produkRef", label: "Produk", featureName: "produk_display", editable: false },
        { id: "customerEmail", label: "Customer Email", featureName: "customer_email", editable: false },
        { id: "rating", label: "Rating", featureName: "rating_display", editable: false },
        { id: "komentar", label: "Komentar", featureName: "komentar", editable: false },
        { id: "tanggalReview", label: "Tanggal Review", featureName: "tanggal_review", editable: false },
      ]}
      itemsEvents={(item) => [
        <Link to={`/reviewandrating/${item.id_review}`}>
          <Button size="sm" variant="primary">Detail</Button>
        </Link>,
        (isAdministrator || item.customer_email === currentUser?.email) && (
          <Link to={`/reviewandrating/${item.id_review}/edit`}>
            <Button size="sm" variant="primary">Edit</Button>
          </Link>
        ),
      ]}
    />
  );
};

export default ReviewAndRatingTable;
