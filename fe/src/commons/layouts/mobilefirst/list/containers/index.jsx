import React from "react";

import { Spinner } from "@/commons/components";
import useAppearanceStore from "@/commons/appearance/store";

const ListContainerCardLayoutMobileFirst = ({
  listName,
  isLoading,
  items,
  children,
}) => {
  const { colorTheme } = useAppearanceStore();

  return (
    <div data-theme={colorTheme} className="prose max-w-md pb-16 pt-4">
      <div className="pl-4 pr-4 pb-16">
        {isLoading ? (
          <div className="py-8 text-center">
            <Spinner />
          </div>
        ) : items?.length !== 0 ? (
          <>
            <h4 className="m-0 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
              {listName}
            </h4>
            {children}
          </>
        ) : (
          <div className="rounded-lg border border-white/60 bg-white/90 px-4 py-8 text-center font-medium text-slate-700 shadow-lg backdrop-blur">
            Tidak ada data untuk ditampilkan
          </div>
        )}
      </div>
    </div>
  );
};

export default ListContainerCardLayoutMobileFirst;
