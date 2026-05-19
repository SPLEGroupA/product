
import React from 'react';
import { Link } from "react-router";
import { useNavigate, useSearchParams } from "react-router"
import { useAuth } from '@/commons/auth';
import { Controller, useForm } from "react-hook-form";
import {
  Button,
  Form,
  InputField,
  SelectionField,
  MultiSelectionField,
  VisualizationAttr,
  Spinner,
  Modal,
} from "@/commons/components";
import {
  ALLOWED_PERMISSIONS,
  findAllowedPermission,
} from "@/commons/constants/allowedPermission";
import cleanFormData from "@/commons/utils/cleanFormData";
import { notifyError, notifySuccess } from "@/commons/utils/toaster";
import * as Layouts from "@/commons/layouts";	
const ProdukTable = ({ 
    listProdukEksklusif}) => {
  const { checkPermission } = useAuth();
  const [selectedUpdateProduk, setSelectedUpdateProduk] = React.useState(null);
  const [selectedKonfirmasiHapusProduk, setSelectedKonfirmasiHapusProduk] = React.useState(null);
  
  return (
  <>
    <Layouts.ListComponentTableLayout
  	  items={[listProdukEksklusif]}
  	  itemsAttrs={[
          {
            id: "idProduk",
            condition: "",
            label: "Id Produk",
            featureName: "id_produk",
            editable: false
          }
  ,        {
            id: "nama",
            condition: "",
            label: "Nama",
            featureName: "nama",
            editable: false
          }
  ,        {
            id: "harga",
            condition: "isCurrency",
            label: "Harga",
            featureName: "harga",
            editable: false
          }
  ,        {
            id: "kategori",
            condition: "",
            label: "Kategori",
            featureName: "kategori",
            editable: false
          }
  ,        {
            id: "stok",
            condition: "",
            label: "Stok",
            featureName: "stok",
            editable: false
          }
  ,        {
            id: "labelEksklusif",
            condition: "",
            label: "Label Eksklusif",
            featureName: "label_eksklusif",
            editable: false
          }
  ]}
        itemsEvents={(produkItem) => [
          <Link to=''>
            <Button
              id="_TKA_KP_TBL_lst_upd"
              size="sm"
              variant=
                          "secondary"
              onClick={() => {
                setSelectedUpdateProduk(produkItem);
                setShowModalUpdateProduk(true);
              }}
            >
              Update
            </Button>
          </Link>
  ,
          <Link to=''>
    <Button
      id="_TKA_KP_TBL_lst_del"
      size="sm"
      variant=
                  "secondary"
      onClick={() => {
        setSelectedKonfirmasiHapusProduk(produkItem);
        setShowModalKonfirmasiHapusProduk(true);
      }}
    >
      Delete
    </Button>
  </Link>
        ]}
  	/>
  </>
  )
};

export default ProdukTable;
