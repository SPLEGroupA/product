
import React from "react";
import { useNavigate, useSearchParams } from "react-router";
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
import savePreOrder from '../services/savePreOrder'
import getListKatalogProduk from '@/katalogProduk/services/getListKatalogProduk'
import { notifyError, notifySuccess} from "@/commons/utils/toaster";
import * as Layouts from "@/commons/layouts";
import { useAuth } from "@/commons/auth";

const PREORDER_STATUS_OPTIONS = [
  { id: "PENDING", label: "Pending" },
  { id: "CONFIRMED", label: "Confirmed" },
  { id: "CANCELLED", label: "Cancelled" },
  { id: "COMPLETED", label: "Completed" },
];

const getTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const FormAddPreOrder = ({ 
 }) => {
  const [produkOptions, setProdukOptions] = React.useState([]);
  const { checkPermission, currentUser } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const lockedCustomerEmail = isAdministrator ? "" : currentUser?.email || "";
  const lockedPreOrderDate = isAdministrator ? "" : getTodayDate();
  const lockedFieldClass =
    "cursor-not-allowed border-slate-400 bg-slate-200 font-semibold text-slate-800 opacity-100 shadow-inner disabled:border-slate-400 disabled:bg-slate-200 disabled:text-slate-800 disabled:opacity-100 read-only:border-slate-400 read-only:bg-slate-200 read-only:text-slate-800";

  const {
    control,
    handleSubmit,
    setValue,
  } = useForm()




  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const lockedProdukRef = searchParams.get("produk_ref")

  React.useEffect(() => {
    const fetchProdukOptions = async () => {
      const response = await getListKatalogProduk();
      const produkList = response?.data?.data ?? [];
      setProdukOptions(produkList.map((produk) => ({
        id_produk: produk.id_produk,
        label: produk.nama || produk.id_produk,
      })));
    };

    fetchProdukOptions();
  }, []);

  React.useEffect(() => {
    if (!isAdministrator && lockedCustomerEmail) {
      setValue("customer_email", lockedCustomerEmail);
    }
    if (!isAdministrator) {
      setValue("tanggal_preorder", lockedPreOrderDate);
    }
  }, [isAdministrator, lockedCustomerEmail, lockedPreOrderDate, setValue]);
  
  const submit = (data) => {
    const cleanData = cleanFormData({
      ...data,
      customer_email: isAdministrator ? data.customer_email : lockedCustomerEmail,
      status_preorder: isAdministrator ? data.status_preorder : "PENDING",
      tanggal_preorder: isAdministrator ? data.tanggal_preorder : lockedPreOrderDate,
    })
    savePreOrder({
      ...cleanData,
    })
    .then(({ data: { data } }) => {
      navigate(`/preorder`)
  	notifySuccess(`Pre-order berhasil ditambahkan!`);
    })
    .catch((error) => {
      console.error(error);
          notifyError(error);
    });
  }
  
  
  return (
	<div>
	  <Layouts.FormComponentLayout
		  title="Tambah Pre-Order" 
		  onSubmit={handleSubmit(submit)}
	
	    vas={[
		  ]}
	
		  formFields={[
	
	      <Controller
	        key="produk_ref"
	        name="produk_ref"
	        control={control}
	        defaultValue={lockedProdukRef ?? ""}
	        render={({ field, fieldState }) => (
	        <SelectionField
	          label="Produk"
	          placeholder="Pilih produk"
	          options={produkOptions}
	          optionKey="id_produk"
	          optionLabel="label"
	          fieldState={fieldState}
	          {...field}
	          disabled={Boolean(lockedProdukRef)}
	          className={Boolean(lockedProdukRef) ? lockedFieldClass : ""}
	          isRequired={false}
	        />
	        )}
	      />
	
	,
	      <Controller
	        key="quantity"
	        name="quantity"
	        control={control}
	        defaultValue="1"
	        render={({ field, fieldState }) => (
	        <InputField
	          type="number"
	          min="1"
	          label="Quantity"
	          placeholder="Masukkan jumlah preorder"
	          fieldState={fieldState}
	          {...field}
	          isRequired={false}
	        />
	        )}
	      />
	
	,
	      <Controller
	        key="nama_pelanggan"
	        name="nama_pelanggan"
	        control={control}
	        render={({ field, fieldState }) => (
	        <InputField
	          label="Nama Pelanggan"
	          placeholder="Masukkan nama pelanggan"
	          fieldState={fieldState}
	          {...field}
	          isRequired={false}
	        />
	        )}
	      />
	
	,
	      <Controller
	        key="customer_email"
	        name="customer_email"
	        control={control}
	        defaultValue={lockedCustomerEmail}
	        render={({ field, fieldState }) => (
	        <InputField
	          type="email"
	          label="Email Customer"
	          placeholder="contoh@email.com"
	          fieldState={fieldState}
	          {...field}
	          value={isAdministrator ? field.value : lockedCustomerEmail}
	          readOnly={!isAdministrator}
	          className={!isAdministrator ? lockedFieldClass : ""}
	          isRequired={false}
	        />
	        )}
	      />
	
	,
	      <Controller
	        key="tanggal_preorder"
	        name="tanggal_preorder"
	        control={control}
	        defaultValue={lockedPreOrderDate}
	        render={({ field, fieldState }) => (
	        <InputField
	          type="date"
	          label="Tanggal Preorder"
	          placeholder="Masukkan tanggal preorder"
	          fieldState={fieldState}
	          {...field}
	          value={isAdministrator ? field.value : lockedPreOrderDate}
	          readOnly={!isAdministrator}
	          disabled={!isAdministrator}
	          className={!isAdministrator ? lockedFieldClass : ""}
	          isRequired={false}
	        />
	        )}
	      />
	
	,
	      isAdministrator && <Controller
	        key="status_preorder"
	        name="status_preorder"
	        control={control}
	        defaultValue="PENDING"
	        render={({ field, fieldState }) => (
	        <SelectionField
	          label="Status Preorder"
	          placeholder="Pilih status preorder"
	          options={PREORDER_STATUS_OPTIONS}
	          optionKey="id"
	          optionLabel="label"
	          fieldState={fieldState}
	          {...field}
	          isRequired={false}
	        />
	        )}
	      />
	
		  ,
	
		  ]}
	
		  itemsEvents={[
		    <Button id="_R4Vr5F0CEfGELYfcAyZ6kQ" key="Submit" type="submit" variant="primary">Submit</Button>
	    ]}
	  />
	    
	</div>
  )
}

export default FormAddPreOrder
