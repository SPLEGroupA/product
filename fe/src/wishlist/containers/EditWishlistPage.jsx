import React, { useEffect, useState } from "react";
import * as Layouts from "@/commons/layouts";
import { useParams } from "@/commons/hooks/useParams";
import FormEditWishlist from "../components/FormEditWishlist";
import getWishlistData from "../services/getWishlistData";

const EditWishlistPage = () => {
  const { id_wishlist } = useParams();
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

  return (
    <Layouts.ViewContainerLayout isLoading={isLoading.editWishlist}>
      {wishlistData && <FormEditWishlist wishlistData={wishlistData} />}
    </Layouts.ViewContainerLayout>
  );
};

export default EditWishlistPage;
