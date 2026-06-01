
import React from 'react';
import { useNavigate } from "react-router";
import ProductDetailView from "./ProductDetailView";
import deleteKatalogProduk from '../services/deleteKatalogProduk'

const DetailKatalogProduk = ({ data }) => {
    const navigate = useNavigate();
  
    const konfirmasi = async () => {
      await deleteKatalogProduk({
        id_produk: data.id_produk,
        id_katalogproduk: data.id_katalogproduk || data.id_produk,
      });
      navigate('/katalogproduk');
    };
  
  return (
    <ProductDetailView
      data={data}
      basePath="/katalogproduk"
      onDelete={konfirmasi}
      deleteTitle="Konfirmasi Hapus Katalog Produk"
      enableCustomerActions
    />
  );
};

export default DetailKatalogProduk;
