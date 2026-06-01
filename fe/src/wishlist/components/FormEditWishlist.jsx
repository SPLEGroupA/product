import React from "react";
import { useNavigate } from "react-router";
import { Controller, useForm } from "react-hook-form";
import { Button, InputField, SelectionField } from "@/commons/components";
import * as Layouts from "@/commons/layouts";
import cleanFormData from "@/commons/utils/cleanFormData";
import { notifyError, notifySuccess } from "@/commons/utils/toaster";
import { useAuth } from "@/commons/auth";
import updateWishlist from "../services/updateWishlist";
import getListKatalogProduk from "@/katalogProduk/services/getListKatalogProduk";

const FormEditWishlist = ({ wishlistData = {} }) => {
  const { checkPermission, currentUser } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const lockedCustomerEmail = isAdministrator ? "" : currentUser?.email || wishlistData?.customer_email || "";
  const lockedFieldClass = "cursor-not-allowed border-slate-400 bg-slate-200 font-semibold text-slate-800 opacity-100";
  const [produkOptions, setProdukOptions] = React.useState([]);
  const navigate = useNavigate();
  const { control, handleSubmit } = useForm();

  React.useEffect(() => {
    getListKatalogProduk().then((response) => {
      const produkList = response?.data?.data ?? [];
      setProdukOptions(produkList.map((produk) => ({ id_produk: produk.id_produk, label: produk.nama || produk.id_produk })));
    });
  }, []);

  const submit = (data) => {
    updateWishlist(cleanFormData({
      ...data,
      id_wishlist: wishlistData?.id_wishlist,
      customer_email: isAdministrator ? data.customer_email : lockedCustomerEmail,
    }))
      .then(() => {
        notifySuccess("Wishlist berhasil diperbarui!");
        navigate("/wishlist");
      })
      .catch((error) => {
        console.error(error);
        notifyError(error);
      });
  };

  return (
    <Layouts.FormComponentLayout
      title="Edit Wishlist"
      onSubmit={handleSubmit(submit)}
      formFields={[
        <Controller key="produk_ref" name="produk_ref" control={control} defaultValue={wishlistData?.produk_ref ?? ""} render={({ field, fieldState }) => (
          <SelectionField label="Produk" placeholder="Pilih produk" options={produkOptions} optionKey="id_produk" optionLabel="label" fieldState={fieldState} {...field} />
        )} />,
        <Controller key="customer_email" name="customer_email" control={control} defaultValue={wishlistData?.customer_email ?? ""} render={({ field, fieldState }) => (
          <InputField
            type="email"
            label="Email Customer"
            placeholder="contoh@email.com"
            fieldState={fieldState}
            {...field}
            value={isAdministrator ? field.value : lockedCustomerEmail}
            readOnly={!isAdministrator}
            className={!isAdministrator ? lockedFieldClass : ""}
          />
        )} />,
        <Controller key="tanggal_ditambahkan" name="tanggal_ditambahkan" control={control} defaultValue={wishlistData?.tanggal_ditambahkan ?? ""} render={({ field, fieldState }) => (
          <InputField type="date" label="Tanggal Ditambahkan" fieldState={fieldState} {...field} />
        )} />,
      ]}
      itemsEvents={[<Button key="submit" type="submit" variant="primary">Submit</Button>]}
    />
  );
};

export default FormEditWishlist;
