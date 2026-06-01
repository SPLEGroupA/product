import React from "react";
import { Link, useNavigate } from "react-router";
import { Button, Modal } from "@/commons/components";
import * as Layouts from "@/commons/layouts";
import { useAuth } from "@/commons/auth";
import { FiArrowLeft } from "react-icons/fi";
import deleteWishlist from "../services/deleteWishlist";

const DetailWishlist = ({ data = {} }) => {
  const { checkPermission, currentUser } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const canManage = isAdministrator || data.customer_email === currentUser?.email;
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);

  const konfirmasi = async () => {
    await deleteWishlist({ id_wishlist: data.id_wishlist });
    navigate("/wishlist");
  };

  return (
    <div className="not-prose space-y-4">
      <Link to="/wishlist" className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-4 py-2 text-sm font-semibold text-rose-600 shadow-lg shadow-slate-950/10 backdrop-blur hover:bg-white">
        <FiArrowLeft />
        Kembali
      </Link>
      <Layouts.DetailComponentLayout
        item={data}
        itemsAttrs={[
          { id: "idWishlist", label: "Id Wishlist", featureName: "id_wishlist" },
          { id: "produkRef", label: "Produk", featureName: "produk_ref" },
          { id: "customerEmail", label: "Customer Email", featureName: "customer_email" },
          { id: "tanggalDitambahkan", label: "Tanggal Ditambahkan", featureName: "tanggal_ditambahkan" },
        ]}
        itemsEvents={[
          canManage && (
            <Link to={`/wishlist/${data.id_wishlist}/edit`}>
              <Button variant="primary">Edit</Button>
            </Link>
          ),
          canManage && <Button variant="secondary" onClick={() => setShowDeleteModal(true)}>Delete</Button>,
        ]}
        itemsModals={[
          <Modal isShow={showDeleteModal} title="Konfirmasi Hapus Wishlist">
            <Button variant="tertiary" onClick={() => setShowDeleteModal(false)}>Batal</Button>
            <Button variant="secondary" onClick={konfirmasi}>Konfirmasi</Button>
          </Modal>,
        ]}
      />
    </div>
  );
};

export default DetailWishlist;
