
import React from 'react';
import { useNavigate } from "react-router";
import ProductDetailView from "@/katalogProduk/components/ProductDetailView";
import deleteKatalogProdukPreOwned from '../services/deleteKatalogProdukPreOwned'

const DetailKatalogProdukPreOwned = ({ data }) => {
    const navigate = useNavigate();
  
    const konfirmasi = async () => {
      await deleteKatalogProdukPreOwned({
        id_produk: data.id_produk,
        id_katalogproduk: data.id_katalogproduk || data.id_produk,
      });
      navigate('/katalogprodukpreowned');
    };
  
  return (
    <ProductDetailView
      data={data}
      basePath="/katalogprodukpreowned"
      variantLabel="Kondisi"
      variantValue={data.kondisi}
      onDelete={konfirmasi}
      deleteTitle="Konfirmasi Hapus Katalog Produk Pre-Owned"
      enableCustomerActions
    />
  );
};

export default DetailKatalogProdukPreOwned;
