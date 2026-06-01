import React from "react";
import { Controller } from "react-hook-form";
import { InputField, SelectionField, TextAreaField } from "@/commons/components";

const CATEGORY_OPTIONS = [
  { value: "Figure", label: "Figure" },
  { value: "Manga", label: "Manga" },
  { value: "Merchandise", label: "Merchandise" },
  { value: "Blu-ray", label: "Blu-ray" },
  { value: "Game", label: "Game" },
  { value: "Aksesori", label: "Aksesori" },
  { value: "Lainnya", label: "Lainnya" },
];

const EXCLUSIVE_LABEL_OPTIONS = [
  { value: "Limited Edition", label: "Limited Edition" },
  { value: "Collector Item", label: "Collector Item" },
  { value: "Sangat Eksklusif", label: "Sangat Eksklusif" },
  { value: "Review Highlight", label: "Review Highlight" },
  { value: "Flash Sale", label: "Flash Sale" },
  { value: "Event Convention", label: "Event Convention" },
  { value: "Seasonal Drop", label: "Seasonal Drop" },
  { value: "Anniversary Promo", label: "Anniversary Promo" },
  { value: "Bundling Eksklusif", label: "Bundling Eksklusif" },
];

const PREOWNED_CONDITION_OPTIONS = [
  { value: "Like New", label: "Like New" },
  { value: "Sangat Baik", label: "Sangat Baik" },
  { value: "Baik", label: "Baik" },
  { value: "Cukup", label: "Cukup" },
];

const withCurrentOption = (options, currentValue) => {
  if (!currentValue || options.some((option) => option.value === currentValue)) {
    return options;
  }
  return [{ value: currentValue, label: currentValue }, ...options];
};

const KatalogProdukFormFields = ({ control, defaultValues = {}, variant }) => {
  const getDefaultValue = (fieldName) => defaultValues?.[fieldName] ?? "";

  return (
    <>
      <Controller
        name="nama"
        control={control}
        defaultValue={getDefaultValue("nama")}
        render={({ field, fieldState }) => (
          <InputField
            label="Nama"
            placeholder="Masukkan nama produk"
            fieldState={fieldState}
            {...field}
            isRequired={false}
          />
        )}
      />

      <Controller
        name="harga"
        control={control}
        defaultValue={getDefaultValue("harga")}
        render={({ field, fieldState }) => (
          <InputField
            type="number"
            min="0"
            step="1000"
            label="Harga"
            placeholder="Masukkan harga"
            fieldState={fieldState}
            {...field}
            isRequired={false}
          />
        )}
      />

      <Controller
        name="kategori"
        control={control}
        defaultValue={getDefaultValue("kategori")}
        render={({ field, fieldState }) => (
          <SelectionField
            label="Kategori"
            placeholder="Pilih kategori"
            options={withCurrentOption(CATEGORY_OPTIONS, getDefaultValue("kategori"))}
            optionKey="value"
            optionLabel="label"
            fieldState={fieldState}
            {...field}
            isRequired={false}
          />
        )}
      />

      <Controller
        name="deskripsi"
        control={control}
        defaultValue={getDefaultValue("deskripsi")}
        render={({ field, fieldState }) => (
          <TextAreaField
            label="Deskripsi"
            placeholder="Tulis deskripsi singkat produk"
            fieldState={fieldState}
            {...field}
            isRequired={false}
          />
        )}
      />

      <Controller
        name="stok"
        control={control}
        defaultValue={getDefaultValue("stok")}
        render={({ field, fieldState }) => (
          <InputField
            type="number"
            min="0"
            step="1"
            label="Stok"
            placeholder="Masukkan jumlah stok"
            fieldState={fieldState}
            {...field}
            isRequired={false}
          />
        )}
      />

      <Controller
        name="gambar_url"
        control={control}
        defaultValue={getDefaultValue("gambar_url")}
        render={({ field, fieldState }) => (
          <InputField
            type="url"
            label="URL Gambar"
            placeholder="https://contoh.com/gambar.jpg"
            fieldState={fieldState}
            {...field}
            isRequired={false}
          />
        )}
      />

      {variant === "exclusive" && (
        <Controller
          name="label_eksklusif"
          control={control}
          defaultValue={getDefaultValue("label_eksklusif")}
          render={({ field, fieldState }) => (
            <SelectionField
              label="Label Eksklusif"
              placeholder="Pilih label eksklusif"
              options={withCurrentOption(
                EXCLUSIVE_LABEL_OPTIONS,
                getDefaultValue("label_eksklusif")
              )}
              optionKey="value"
              optionLabel="label"
              fieldState={fieldState}
              {...field}
              isRequired={false}
            />
          )}
        />
      )}

      {variant === "preowned" && (
        <Controller
          name="kondisi"
          control={control}
          defaultValue={getDefaultValue("kondisi")}
          render={({ field, fieldState }) => (
            <SelectionField
              label="Kondisi"
              placeholder="Pilih kondisi"
              options={withCurrentOption(
                PREOWNED_CONDITION_OPTIONS,
                getDefaultValue("kondisi")
              )}
              optionKey="value"
              optionLabel="label"
              fieldState={fieldState}
              {...field}
              isRequired={false}
            />
          )}
        />
      )}
    </>
  );
};

export default KatalogProdukFormFields;
