
import React from 'react';
import { useNavigate } from "react-router";
import ProductDetailView from "@/katalogProduk/components/ProductDetailView";
import deleteKatalogProdukEksklusif from '../services/deleteKatalogProdukEksklusif'

const DetailKatalogProdukEksklusif = ({ data }) => {
    const navigate = useNavigate();
  
    const konfirmasi = async () => {
      await deleteKatalogProdukEksklusif({
        id_produk: data.id_produk,
        id_katalogproduk: data.id_katalogproduk || data.id_produk,
      });
      navigate('/katalogprodukeksklusif');
    };
  
  return (
    <ProductDetailView
      data={data}
      basePath="/katalogprodukeksklusif"
      variantLabel="Label Eksklusif"
      variantValue={data.label_eksklusif}
      onDelete={konfirmasi}
      deleteTitle="Konfirmasi Hapus Katalog Produk Eksklusif"
      enableCustomerActions
    />
  );
};

export default DetailKatalogProdukEksklusif;
