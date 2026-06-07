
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
import updatePreOrder from '../services/updatePreOrder'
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

const FormEditPreOrder = ({ 
	preOrderData
 }) => {
  const [produkOptions, setProdukOptions] = React.useState([]);
  const { checkPermission, currentUser } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const lockedCustomerEmail = isAdministrator ? "" : currentUser?.email || "";

  const { 
    control, 
    handleSubmit,
    setValue,
  } = useForm()
  
  
  
  
  const navigate = useNavigate()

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
  }, [isAdministrator, lockedCustomerEmail, setValue]);
  
  const submit = (data) => {
    const cleanData = cleanFormData({
      ...data,
      customer_email: isAdministrator ? data.customer_email : lockedCustomerEmail,
    })
    updatePreOrder({
      id_preorder: preOrderData?.id_preorder,
      ...cleanData,
    })
    .then(({ data: { data } }) => {
      navigate(`/preorder`)
  	notifySuccess(`Pre-order berhasil diperbarui!`);
    })
    .catch((error) => {
      console.error(error);
          notifyError(error);
    });
  }
  
  
  return (
	<div>
	  <Layouts.FormComponentLayout
		  title="Edit Pre-Order" 
		  onSubmit={handleSubmit(submit)}
	
	    vas={[
		  ]}
	
		  formFields={[
	
	      <Controller
	        key="produk_ref"
	        name="produk_ref"
	        control={control}
	        defaultValue={preOrderData?.produk_ref ?? ""}
	        render={({ field, fieldState }) => (
	        <SelectionField
	          label="Produk"
	          placeholder="Pilih produk"
	          options={produkOptions}
	          optionKey="id_produk"
	          optionLabel="label"
	          fieldState={fieldState}
	          {...field}
	          isRequired={false}
	        />
	        )}
	      />
	
	,
	      <Controller
	        key="quantity"
	        name="quantity"
	        control={control}
	        defaultValue={preOrderData?.quantity ?? "1"}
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
	        defaultValue={preOrderData?.nama_pelanggan ?? ""}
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
	        defaultValue={isAdministrator ? preOrderData?.customer_email ?? "" : lockedCustomerEmail}
	        render={({ field, fieldState }) => (
	        <InputField
	          type="email"
	          label="Email Customer"
	          placeholder="contoh@email.com"
	          fieldState={fieldState}
	          {...field}
	          value={isAdministrator ? field.value : lockedCustomerEmail}
	          readOnly={!isAdministrator}
	          className={!isAdministrator ? "bg-slate-100 text-slate-500" : ""}
	          isRequired={false}
	        />
	        )}
	      />
	
	,
	      <Controller
	        key="tanggal_preorder"
	        name="tanggal_preorder"
	        control={control}
	        defaultValue={preOrderData?.tanggal_preorder ?? ""}
	        render={({ field, fieldState }) => (
	        <InputField
	          type="date"
	          label="Tanggal Preorder"
	          placeholder="Masukkan tanggal preorder"
	          fieldState={fieldState}
	          {...field}
	          isRequired={false}
	        />
	        )}
	      />
	
	,
	      <Controller
	        key="status_preorder"
	        name="status_preorder"
	        control={control}
	        defaultValue={preOrderData?.status_preorder ?? "PENDING"}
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
		    <Button id="_R4Vr8V0CEfGELYfcAyZ6kQ" key="Submit" type="submit" variant="primary">Submit</Button>
	    ]}
	  />
	    
	</div>
  )
}

export default FormEditPreOrder
