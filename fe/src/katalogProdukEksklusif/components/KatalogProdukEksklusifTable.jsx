
import React from 'react';
import ProductCardGrid from "@/katalogProduk/components/ProductCardGrid";
const KatalogProdukEksklusifTable = ({ 
    katalogprodukeksklusif}) => {
  return (
    <ProductCardGrid
      items={katalogprodukeksklusif}
      basePath="/katalogprodukeksklusif"
      badgeFeatureName="label_eksklusif"
      enableCustomerActions
    />
  )
};

export default KatalogProdukEksklusifTable;
