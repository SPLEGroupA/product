import React, { useContext, useEffect, useState } from "react";
import * as Layouts from "@/commons/layouts";
import { HeaderContext } from "@/commons/components";
import { useParams } from "@/commons/hooks/useParams";
import DetailWishlist from "../components/DetailWishlist";
import getDetailWishlist from "../services/getDetailWishlist";

const DetailWishlistPage = () => {
  const { setTitle } = useContext(HeaderContext);
  const { id_wishlist } = useParams();
  const [detailWishlist, setDetailWishlist] = useState();
  const [isLoading, setIsLoading] = useState({ detailWishlist: false });

  useEffect(() => setTitle("Detail Wishlist"), [setTitle]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading((prev) => ({ ...prev, detailWishlist: true }));
        const response = await getDetailWishlist({ id_wishlist });
        setDetailWishlist(response?.data?.data);
      } finally {
        setIsLoading((prev) => ({ ...prev, detailWishlist: false }));
      }
    };
    fetchData();
  }, [id_wishlist]);

  return (
    <Layouts.ViewContainerLayout isLoading={isLoading.detailWishlist}>
      <DetailWishlist data={{ ...detailWishlist }} />
    </Layouts.ViewContainerLayout>
  );
};

export default DetailWishlistPage;
