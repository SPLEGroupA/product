import React from "react";
import { useNavigate } from "react-router";
import { Controller, useForm } from "react-hook-form";
import { Button, InputField, SelectionField, TextAreaField } from "@/commons/components";
import * as Layouts from "@/commons/layouts";
import cleanFormData from "@/commons/utils/cleanFormData";
import { notifyError, notifySuccess } from "@/commons/utils/toaster";
import { useAuth } from "@/commons/auth";
import updateReviewAndRating from "../services/updateReviewAndRating";
import getListKatalogProduk from "@/katalogProduk/services/getListKatalogProduk";

const ratingOptions = [1, 2, 3, 4, 5].map((value) => ({ id: String(value), label: `${value} Bintang` }));

const FormEditReviewAndRating = ({ reviewAndRatingData = {} }) => {
  const { checkPermission, currentUser } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const lockedCustomerEmail = isAdministrator ? "" : currentUser?.email || reviewAndRatingData?.customer_email || "";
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
    updateReviewAndRating(cleanFormData({
      ...data,
      id_review: reviewAndRatingData?.id_review,
      customer_email: isAdministrator ? data.customer_email : lockedCustomerEmail,
      rating: Number(data.rating),
    }))
      .then(() => {
        notifySuccess("Review berhasil diperbarui!");
        navigate("/reviewandrating");
      })
      .catch((error) => {
        console.error(error);
        notifyError(error);
      });
  };

  return (
    <Layouts.FormComponentLayout
      title="Edit Review"
      onSubmit={handleSubmit(submit)}
      formFields={[
        <Controller key="produk_ref" name="produk_ref" control={control} defaultValue={reviewAndRatingData?.produk_ref ?? ""} render={({ field, fieldState }) => (
          <SelectionField label="Produk" placeholder="Pilih produk" options={produkOptions} optionKey="id_produk" optionLabel="label" fieldState={fieldState} {...field} />
        )} />,
        <Controller key="rating" name="rating" control={control} defaultValue={String(reviewAndRatingData?.rating ?? 5)} render={({ field, fieldState }) => (
          <SelectionField label="Rating" placeholder="Pilih rating" options={ratingOptions} optionKey="id" optionLabel="label" fieldState={fieldState} {...field} />
        )} />,
        <Controller key="komentar" name="komentar" control={control} defaultValue={reviewAndRatingData?.komentar ?? ""} render={({ field, fieldState }) => (
          <TextAreaField label="Komentar" placeholder="Tulis review singkat" fieldState={fieldState} {...field} />
        )} />,
        <Controller key="customer_email" name="customer_email" control={control} defaultValue={reviewAndRatingData?.customer_email ?? ""} render={({ field, fieldState }) => (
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
        <Controller key="tanggal_review" name="tanggal_review" control={control} defaultValue={reviewAndRatingData?.tanggal_review ?? ""} render={({ field, fieldState }) => (
          <InputField type="date" label="Tanggal Review" fieldState={fieldState} {...field} />
        )} />,
      ]}
      itemsEvents={[<Button key="submit" type="submit" variant="primary">Submit</Button>]}
    />
  );
};

export default FormEditReviewAndRating;
