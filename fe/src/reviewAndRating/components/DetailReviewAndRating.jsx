import React from "react";
import { Link, useNavigate } from "react-router";
import { Button, Modal } from "@/commons/components";
import * as Layouts from "@/commons/layouts";
import { useAuth } from "@/commons/auth";
import { FiArrowLeft } from "react-icons/fi";
import deleteReviewAndRating from "../services/deleteReviewAndRating";

const DetailReviewAndRating = ({ data = {} }) => {
  const { checkPermission, currentUser } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const canManage = isAdministrator || data.customer_email === currentUser?.email;
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);

  const konfirmasi = async () => {
    await deleteReviewAndRating({ id_review: data.id_review });
    navigate("/reviewandrating");
  };

  return (
    <div className="not-prose space-y-4">
      <Link to="/reviewandrating" className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-4 py-2 text-sm font-semibold text-rose-600 shadow-lg shadow-slate-950/10 backdrop-blur hover:bg-white">
        <FiArrowLeft />
        Kembali
      </Link>
      <Layouts.DetailComponentLayout
        item={{ ...data, rating_display: data.rating ? `${data.rating} / 5` : "-" }}
        itemsAttrs={[
          { id: "idReview", label: "Id Review", featureName: "id_review" },
          { id: "produkRef", label: "Produk", featureName: "produk_ref" },
          { id: "customerEmail", label: "Customer Email", featureName: "customer_email" },
          { id: "rating", label: "Rating", featureName: "rating_display" },
          { id: "komentar", label: "Komentar", featureName: "komentar" },
          { id: "tanggalReview", label: "Tanggal Review", featureName: "tanggal_review" },
        ]}
        itemsEvents={[
          canManage && (
            <Link to={`/reviewandrating/${data.id_review}/edit`}>
              <Button variant="primary">Edit</Button>
            </Link>
          ),
          canManage && <Button variant="secondary" onClick={() => setShowDeleteModal(true)}>Delete</Button>,
        ]}
        itemsModals={[
          <Modal isShow={showDeleteModal} title="Konfirmasi Hapus Review">
            <Button variant="tertiary" onClick={() => setShowDeleteModal(false)}>Batal</Button>
            <Button variant="secondary" onClick={konfirmasi}>Konfirmasi</Button>
          </Modal>,
        ]}
      />
    </div>
  );
};

export default DetailReviewAndRating;
