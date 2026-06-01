import React from "react";
import PropTypes from "prop-types";
import { Spinner } from "@/commons/components";

const DetailContainerLayout = ({ title, isLoading, items, children }) => {
  return (
    <div className="container mx-auto max-w-4xl">
      <h2 className="text-center text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] sm:text-left">
        {title}
      </h2>
      {isLoading ? (
        <div className={"py-8 text-center"}>
          <Spinner />
        </div>
      ) : Object.keys(items).length ? (
        children
      ) : (
        <div className="rounded-lg border border-white/60 bg-white/90 px-4 py-8 text-center font-medium text-slate-700 shadow-lg backdrop-blur">
          Tidak ada detail data untuk ditampilkan
        </div>
      )}
    </div>
  );
};

DetailContainerLayout.propTypes = {
  title: PropTypes.string.isRequired,
  isLoading: PropTypes.bool.isRequired,
  items: PropTypes.object.isRequired,
  children: PropTypes.node.isRequired,
  isCorrelatedWithAnotherComponent: PropTypes.bool,
};

export default DetailContainerLayout;
