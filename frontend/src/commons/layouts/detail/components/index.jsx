import React from "react";
import { VisualizationAttr } from "@/commons/components";

const DetailComponentLayout = ({
  item,
  itemsAttrs,
  itemsEvents,
  itemsModals,
}) => {
  const formatCurrency = (amount) => {
    if (amount === null || amount === undefined || amount === "") return amount;
    const n =
      typeof amount === "number"
        ? amount
        : Number(String(amount).split(",").join(""));
    if (Number.isNaN(n)) return amount;

    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(n);
  };

  const resolveContent = (va) => {
    const raw = item?.[va.featureName];

    if (va?.condition?.includes("isCurrency")) {
      return formatCurrency(raw);
    }

    return raw;
  };

  return (
    <div className="card card-body mx-auto w-full bg-white shadow-xl not-prose p-4 sm:p-8">
      <div className="flex flex-col sm:flex-row">
        <div className="sm:w-1/2">
          {itemsAttrs?.map(
            (va) =>
              va.label.match("Gambar") && (
                <VisualizationAttr
                  label={va.label}
                  content={resolveContent(va)}
                  isFile={va?.condition?.includes("isFile")}
                />
              )
          )}
        </div>
        <div className="flex flex-col px-4 gap-2 sm:w-1/2">
          <div className="grid grid-cols-2 gap-2 content-start">
            {itemsAttrs?.map(
              (va) =>
                !va.label.match("Deskripsi") &&
                !va.label.match("Gambar") && (
                  <VisualizationAttr
                    label={va.label}
                    content={resolveContent(va)}
                    isFile={va?.condition?.includes("isFile")}
                  />
                )
            )}
          </div>
          {itemsAttrs?.map(
            (va) =>
              va.label.match("Deskripsi") && (
                <VisualizationAttr
                  label={va.label}
                  content={resolveContent(va)}
                  isFile={va?.condition?.includes("isFile")}
                />
              )
          )}
        </div>
      </div>
      <div className="card-actions justify-end">
        {/* View Element Event [singularName /] Element*/}
        {itemsEvents?.map((event) => event)}
      </div>
      {itemsModals?.map((modal) => modal)}
    </div>
  );
};

export default DetailComponentLayout;
