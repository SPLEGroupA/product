import React, { useEffect, useState } from "react";
import * as Layouts from "@/commons/layouts";
import { useParams } from "@/commons/hooks/useParams";
import { useAuth } from "@/commons/auth";
import FormEditWishlist from "../components/FormEditWishlist";
import getWishlistData from "../services/getWishlistData";

const EditWishlistPage = () => {
  const { id_wishlist } = useParams();
  const { checkPermission, currentUser } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const [wishlistData, setWishlistData] = useState();
  const [isLoading, setIsLoading] = useState({ editWishlist: false });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading((prev) => ({ ...prev, editWishlist: true }));
        const response = await getWishlistData({ id_wishlist });
        setWishlistData(response?.data?.data);
      } finally {
        setIsLoading((prev) => ({ ...prev, editWishlist: false }));
      }
    };
    fetchData();
  }, [id_wishlist]);

  const canManage = wishlistData && (isAdministrator || wishlistData.customer_email === currentUser?.email);

  return (
    <Layouts.ViewContainerLayout isLoading={isLoading.editWishlist}>
      {canManage && <FormEditWishlist wishlistData={wishlistData} />}
      {wishlistData && !canManage && (
        <div className="rounded-lg border border-white/60 bg-white/90 px-4 py-8 text-center font-medium text-slate-700 shadow-lg backdrop-blur">
          Kamu hanya bisa mengedit wishlist milik akunmu sendiri.
        </div>
      )}
    </Layouts.ViewContainerLayout>
  );
};

export default EditWishlistPage;
