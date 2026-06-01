import React from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "@/commons/components";
import { useAuth } from "@/commons/auth";
import { isMobile } from "@/commons/utils/responsive";
import * as Layouts from "@/commons/layouts";
import { FiExternalLink } from "react-icons/fi";

const WishlistTable = ({ listWishlist = [], productLookup = {} }) => {
  const { checkPermission, currentUser } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const navigate = useNavigate();
  const items = listWishlist.map((item) => ({
    ...item,
    produk_display: (
      <Link
        to={`/katalogproduk/${item.produk_ref}`}
        className="inline-flex items-center gap-1.5 text-slate-900 hover:text-slate-700"
      >
        <span>{productLookup[item.produk_ref] || item.produk_ref}</span>
        <FiExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
      </Link>
    ),
  }));

  const detail = (item) => {
    if (isMobile()) navigate(`/wishlist/${item.id_wishlist}`);
  };

  return (
    <Layouts.ListComponentTableLayout
      items={[items]}
      detail={detail}
      itemsAttrs={[
        { id: "idWishlist", label: "Id Wishlist", featureName: "id_wishlist", editable: false },
        { id: "produkRef", label: "Produk", featureName: "produk_display", editable: false },
        { id: "customerEmail", label: "Customer Email", featureName: "customer_email", editable: false },
        { id: "tanggalDitambahkan", label: "Tanggal Ditambahkan", featureName: "tanggal_ditambahkan", editable: false },
      ]}
      itemsEvents={(item) => [
        <Link to={`/wishlist/${item.id_wishlist}`}>
          <Button size="sm" variant="primary">Detail</Button>
        </Link>,
        (isAdministrator || item.customer_email === currentUser?.email) && (
          <Link to={`/wishlist/${item.id_wishlist}/edit`}>
            <Button size="sm" variant="primary">Edit</Button>
          </Link>
        ),
      ]}
    />
  );
};

export default WishlistTable;
