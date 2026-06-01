import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { Button } from "@/commons/components";
import * as Layouts from "@/commons/layouts";
import { HeaderContext } from "@/commons/components";
import { useAuth } from "@/commons/auth";
import ReviewAndRatingTable from "../components/ReviewAndRatingTable";
import getListReviewAndRating from "../services/getListReviewAndRating";
import getListKatalogProduk from "@/katalogProduk/services/getListKatalogProduk";

const TableReviewAndRatingPage = () => {
  const { setTitle } = useContext(HeaderContext);
  const { checkPermission, currentUser } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const [isLoading, setIsLoading] = useState({ tableReviewAndRating: false });
  const [listReviewAndRating, setListReviewAndRating] = useState([]);
  const [productLookup, setProductLookup] = useState({});

  useEffect(() => setTitle("Review & Rating"), [setTitle]);

  useEffect(() => {
    const fetchData = async () => {
      if (!isAdministrator && !currentUser?.email) return;
      try {
        setIsLoading((prev) => ({ ...prev, tableReviewAndRating: true }));
        const params = isAdministrator ? {} : { customer_email: currentUser.email };
        const [reviewResponse, katalogResponse] = await Promise.all([
          getListReviewAndRating(params),
          getListKatalogProduk(),
        ]);
        setListReviewAndRating(reviewResponse?.data?.data ?? []);
        const produkList = katalogResponse?.data?.data ?? [];
        setProductLookup(produkList.reduce((lookup, produk) => ({ ...lookup, [produk.id_produk]: produk.nama }), {}));
      } finally {
        setIsLoading((prev) => ({ ...prev, tableReviewAndRating: false }));
      }
    };
    fetchData();
  }, [isAdministrator, currentUser?.email]);

  return (
    <Layouts.ViewContainerLayout
      buttons={
        <Layouts.ViewContainerButtonLayout>
          <Link to="/reviewandrating/add">
            <Button className="p-2" variant="primary">Tambah</Button>
          </Link>
        </Layouts.ViewContainerButtonLayout>
      }
    >
      <Layouts.ListContainerTableLayout title="Review & Rating" singularName="Review" items={[listReviewAndRating]} isLoading={isLoading.tableReviewAndRating}>
        <ReviewAndRatingTable listReviewAndRating={listReviewAndRating} productLookup={productLookup} />
      </Layouts.ListContainerTableLayout>
    </Layouts.ViewContainerLayout>
  );
};

export default TableReviewAndRatingPage;
