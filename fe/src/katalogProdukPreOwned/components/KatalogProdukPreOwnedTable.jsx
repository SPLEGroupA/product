
import React from 'react';
import ProductCardGrid from "@/katalogProduk/components/ProductCardGrid";
const KatalogProdukPreOwnedTable = ({ 
    katalogprodukpreowned}) => {
  return (
    <ProductCardGrid
      items={katalogprodukpreowned}
      basePath="/katalogprodukpreowned"
      badgeLabel="Kondisi"
      badgeFeatureName="kondisi"
      enableCustomerActions
    />
  )
};

export default KatalogProdukPreOwnedTable;
