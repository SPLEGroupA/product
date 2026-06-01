import React from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Controller, useForm } from "react-hook-form";
import { Button, InputField, SelectionField } from "@/commons/components";
import * as Layouts from "@/commons/layouts";
import { useAuth } from "@/commons/auth";
import cleanFormData from "@/commons/utils/cleanFormData";
import { notifyError, notifySuccess } from "@/commons/utils/toaster";
import saveWishlist from "../services/saveWishlist";
import getListKatalogProduk from "@/katalogProduk/services/getListKatalogProduk";

const getTodayDate = () => new Date().toISOString().slice(0, 10);
const lockedFieldClass = "cursor-not-allowed border-slate-400 bg-slate-200 font-semibold text-slate-800 opacity-100";

const FormAddWishlist = () => {
  const { checkPermission, currentUser } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const lockedCustomerEmail = isAdministrator ? "" : currentUser?.email || "";
  const lockedDate = isAdministrator ? "" : getTodayDate();
  const [produkOptions, setProdukOptions] = React.useState([]);
  const [searchParams] = useSearchParams();
  const lockedProdukRef = searchParams.get("produk_ref");
  const navigate = useNavigate();
  const { control, handleSubmit, setValue } = useForm();

  React.useEffect(() => {
    getListKatalogProduk().then((response) => {
      const produkList = response?.data?.data ?? [];
      setProdukOptions(produkList.map((produk) => ({ id_produk: produk.id_produk, label: produk.nama || produk.id_produk })));
    });
  }, []);

  React.useEffect(() => {
    if (!isAdministrator && lockedCustomerEmail) setValue("customer_email", lockedCustomerEmail);
    if (!isAdministrator) setValue("tanggal_ditambahkan", lockedDate);
  }, [isAdministrator, lockedCustomerEmail, lockedDate, setValue]);

  const submit = (data) => {
    saveWishlist(cleanFormData({
      ...data,
      customer_email: isAdministrator ? data.customer_email : lockedCustomerEmail,
      tanggal_ditambahkan: isAdministrator ? data.tanggal_ditambahkan : lockedDate,
    }))
      .then(() => {
        notifySuccess("Wishlist berhasil ditambahkan!");
        navigate("/wishlist");
      })
      .catch((error) => {
        console.error(error);
        notifyError(error);
      });
  };

  return (
    <Layouts.FormComponentLayout
      title="Tambah Wishlist"
      onSubmit={handleSubmit(submit)}
      formFields={[
        <Controller key="produk_ref" name="produk_ref" control={control} defaultValue={lockedProdukRef ?? ""} render={({ field, fieldState }) => (
          <SelectionField label="Produk" placeholder="Pilih produk" options={produkOptions} optionKey="id_produk" optionLabel="label" fieldState={fieldState} {...field} disabled={Boolean(lockedProdukRef)} className={Boolean(lockedProdukRef) ? lockedFieldClass : ""} />
        )} />,
        <Controller key="customer_email" name="customer_email" control={control} defaultValue={lockedCustomerEmail} render={({ field, fieldState }) => (
          <InputField type="email" label="Email Customer" placeholder="contoh@email.com" fieldState={fieldState} {...field} value={isAdministrator ? field.value : lockedCustomerEmail} readOnly={!isAdministrator} className={!isAdministrator ? lockedFieldClass : ""} />
        )} />,
        <Controller key="tanggal_ditambahkan" name="tanggal_ditambahkan" control={control} defaultValue={lockedDate} render={({ field, fieldState }) => (
          <InputField type="date" label="Tanggal Ditambahkan" fieldState={fieldState} {...field} value={isAdministrator ? field.value : lockedDate} readOnly={!isAdministrator} disabled={!isAdministrator} className={!isAdministrator ? lockedFieldClass : ""} />
        )} />,
      ]}
      itemsEvents={[<Button key="submit" type="submit" variant="primary">Submit</Button>]}
    />
  );
};

export default FormAddWishlist;
