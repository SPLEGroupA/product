import React from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Controller, useForm } from "react-hook-form";
import { Button, InputField, SelectionField, TextAreaField } from "@/commons/components";
import * as Layouts from "@/commons/layouts";
import { useAuth } from "@/commons/auth";
import cleanFormData from "@/commons/utils/cleanFormData";
import { notifyError, notifySuccess } from "@/commons/utils/toaster";
import saveReviewAndRating from "../services/saveReviewAndRating";
import getListKatalogProduk from "@/katalogProduk/services/getListKatalogProduk";

const getTodayDate = () => new Date().toISOString().slice(0, 10);
const lockedFieldClass = "cursor-not-allowed border-slate-400 bg-slate-200 font-semibold text-slate-800 opacity-100";
const ratingOptions = [1, 2, 3, 4, 5].map((value) => ({ id: String(value), label: `${value} Bintang` }));

const FormAddReviewAndRating = () => {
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
    if (!isAdministrator) setValue("tanggal_review", lockedDate);
  }, [isAdministrator, lockedCustomerEmail, lockedDate, setValue]);

  const submit = (data) => {
    saveReviewAndRating(cleanFormData({
      ...data,
      customer_email: isAdministrator ? data.customer_email : lockedCustomerEmail,
      tanggal_review: isAdministrator ? data.tanggal_review : lockedDate,
      rating: Number(data.rating),
    }))
      .then(() => {
        notifySuccess("Review berhasil ditambahkan!");
        navigate("/reviewandrating");
      })
      .catch((error) => {
        console.error(error);
        notifyError(error);
      });
  };

  return (
    <Layouts.FormComponentLayout
      title="Tambah Review"
      onSubmit={handleSubmit(submit)}
      formFields={[
        <Controller key="produk_ref" name="produk_ref" control={control} defaultValue={lockedProdukRef ?? ""} render={({ field, fieldState }) => (
          <SelectionField label="Produk" placeholder="Pilih produk" options={produkOptions} optionKey="id_produk" optionLabel="label" fieldState={fieldState} {...field} disabled={Boolean(lockedProdukRef)} className={Boolean(lockedProdukRef) ? lockedFieldClass : ""} />
        )} />,
        <Controller key="rating" name="rating" control={control} defaultValue="5" render={({ field, fieldState }) => (
          <SelectionField label="Rating" placeholder="Pilih rating" options={ratingOptions} optionKey="id" optionLabel="label" fieldState={fieldState} {...field} />
        )} />,
        <Controller key="komentar" name="komentar" control={control} defaultValue="" render={({ field, fieldState }) => (
          <TextAreaField label="Komentar" placeholder="Tulis review singkat" fieldState={fieldState} {...field} />
        )} />,
        <Controller key="customer_email" name="customer_email" control={control} defaultValue={lockedCustomerEmail} render={({ field, fieldState }) => (
          <InputField type="email" label="Email Customer" placeholder="contoh@email.com" fieldState={fieldState} {...field} value={isAdministrator ? field.value : lockedCustomerEmail} readOnly={!isAdministrator} className={!isAdministrator ? lockedFieldClass : ""} />
        )} />,
        <Controller key="tanggal_review" name="tanggal_review" control={control} defaultValue={lockedDate} render={({ field, fieldState }) => (
          <InputField type="date" label="Tanggal Review" fieldState={fieldState} {...field} value={isAdministrator ? field.value : lockedDate} readOnly={!isAdministrator} disabled={!isAdministrator} className={!isAdministrator ? lockedFieldClass : ""} />
        )} />,
      ]}
      itemsEvents={[<Button key="submit" type="submit" variant="primary">Submit</Button>]}
    />
  );
};

export default FormAddReviewAndRating;
