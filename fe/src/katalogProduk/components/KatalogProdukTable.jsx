
import React from 'react';
import ProductCardGrid from "./ProductCardGrid";
const KatalogProdukTable = ({ 
    listKatalogProduk}) => {
  return (
    <ProductCardGrid
      items={listKatalogProduk}
      basePath="/katalogproduk"
      enableCustomerActions
    />
  )
};

export default KatalogProdukTable;
