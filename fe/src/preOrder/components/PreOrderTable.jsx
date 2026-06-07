
import React from 'react';
import { Link, useNavigate } from "react-router";
import { useParams } from "@/commons/hooks/useParams"
import { useAuth } from '@/commons/auth';
import { Button, Modal, Spinner } from '@/commons/components';
import { isMobile } from '@/commons/utils/responsive';
import * as Layouts from "@/commons/layouts";
import { FiExternalLink } from "react-icons/fi";
const PreOrderTable = ({ 
    listPreOrder,
    productLookup = {}}) => {
  const { checkPermission } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const navigate = useNavigate();
  const listPreOrderWithProductName = listPreOrder?.map((preOrderItem) => ({
    ...preOrderItem,
    produk_display: (
      <Link
        to={`/katalogproduk/${preOrderItem.produk_ref}`}
        className="inline-flex items-center gap-1.5 text-slate-900 hover:text-slate-700"
        title="Lihat detail produk"
      >
        <span>{productLookup[preOrderItem.produk_ref] || preOrderItem.produk_ref}</span>
        <FiExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
      </Link>
    ),
  }));

  const detail = async (preOrderItem) => {
    isMobile() && navigate(`/preorder/${preOrderItem.id_preorder}`
    );
  };
  
  return (
  <>
    <Layouts.ListComponentTableLayout
  	  items={[listPreOrderWithProductName]}
  	  detail={detail}
  	  itemsAttrs={[
          {
            id: "idPreorder",
            condition: "",
            label: "Id Preorder",
            featureName: "id_preorder",
            editable: false
          }
  ,        {
            id: "tanggalPreorder",
            condition: "",
            label: "Tanggal Preorder",
            featureName: "tanggal_preorder",
            editable: false
          }
  ,        {
            id: "statusPreorder",
            condition: "",
            label: "Status Preorder",
            featureName: "status_preorder",
            editable: false
          }
  ,        {
            id: "produkRef",
            condition: "",
            label: "Produk",
            featureName: "produk_display",
            editable: false
          }
  ,        {
            id: "preorderQuantity",
            condition: "",
            label: "Quantity",
            featureName: "quantity",
            editable: false
          }
  ,        {
            id: "customerEmail",
            condition: "",
            label: "Customer Email",
            featureName: "customer_email",
            editable: false
          }
  ,        {
            id: "namaPelanggan",
            condition: "",
            label: "Nama Pelanggan",
            featureName: "nama_pelanggan",
            editable: false
          }
  ]}
        itemsEvents={(preOrderItem) => [
          <Link to={`/preorder/${preOrderItem.id_preorder}`}>
            <Button
              id="_R4VryV0CEfGELYfcAyZ6kQ"
              size="sm"
              variant=
                  "primary"
            >
              Detail
            </Button>
          </Link>
  ,
          isAdministrator && (
          <Link to={`/preorder/${preOrderItem.id_preorder}/edit`}>
    <Button
      id="_R4Vr6V0CEfGELYfcAyZ6kQ"
      size="sm"
      variant=
          "primary"
    >
      Edit
    </Button>
  </Link>
          )
        ]}
  	/>
  </>
  )
};

export default PreOrderTable;
