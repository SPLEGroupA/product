import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { Button } from "@/commons/components";
import * as Layouts from "@/commons/layouts";
import { HeaderContext } from "@/commons/components";
import { useAuth } from "@/commons/auth";
import WishlistTable from "../components/WishlistTable";
import getListWishlist from "../services/getListWishlist";
import getListKatalogProduk from "@/katalogProduk/services/getListKatalogProduk";

const TableWishlistPage = () => {
  const { setTitle } = useContext(HeaderContext);
  const { checkPermission, currentUser } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const [isLoading, setIsLoading] = useState({ tableWishlist: false });
  const [listWishlist, setListWishlist] = useState([]);
  const [productLookup, setProductLookup] = useState({});

  useEffect(() => {
    setTitle("Wishlist");
  }, [setTitle]);

  useEffect(() => {
    const fetchData = async () => {
      if (!isAdministrator && !currentUser?.email) return;
      try {
        setIsLoading((prev) => ({ ...prev, tableWishlist: true }));
        const wishlistParams = isAdministrator ? {} : { customer_email: currentUser.email };
        const [wishlistResponse, katalogProdukResponse] = await Promise.all([
          getListWishlist(wishlistParams),
          getListKatalogProduk(),
        ]);
        setListWishlist(wishlistResponse?.data?.data ?? []);
        const produkList = katalogProdukResponse?.data?.data ?? [];
        setProductLookup(
          produkList.reduce(
            (lookup, produk) => ({ ...lookup, [produk.id_produk]: produk.nama }),
            {}
          )
        );
      } finally {
        setIsLoading((prev) => ({ ...prev, tableWishlist: false }));
      }
    };
    fetchData();
  }, [isAdministrator, currentUser?.email]);

  return (
    <Layouts.ViewContainerLayout
      buttons={
        <Layouts.ViewContainerButtonLayout>
          <Link to="/wishlist/add">
            <Button className="p-2" variant="primary">Tambah</Button>
          </Link>
        </Layouts.ViewContainerButtonLayout>
      }
    >
      <Layouts.ListContainerTableLayout
        title="Wishlist"
        singularName="Wishlist"
        items={[listWishlist]}
        isLoading={isLoading.tableWishlist}
      >
        <WishlistTable listWishlist={listWishlist} productLookup={productLookup} />
      </Layouts.ListContainerTableLayout>
    </Layouts.ViewContainerLayout>
  );
};

export default TableWishlistPage;
