import React from "react";
import { Link } from "react-router";
import { Button, Modal } from "@/commons/components";
import { useAuth } from "@/commons/auth";
import {
  FiArrowLeft,
  FiEdit2,
  FiHash,
  FiPackage,
  FiTag,
  FiTrash2,
} from "react-icons/fi";
import { DEFAULT_PRODUCT_IMAGE } from "./ProductCardGrid";

const formatPrice = (value) => {
  const amount = Number(value);
  if (Number.isNaN(amount)) return value || "-";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
};

const ProductDetailView = ({
  data,
  basePath,
  variantLabel,
  variantValue,
  onDelete,
  deleteTitle,
  enableCustomerActions = false,
}) => {
  const { isAuthenticated, checkPermission } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const showCustomerActions = enableCustomerActions && isAuthenticated && !isAdministrator;
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);

  const specs = [
    {
      label: "Kategori",
      value: data.kategori || "Tanpa kategori",
      icon: <FiTag />,
    },
    {
      label: "Stok",
      value: data.stok ?? "-",
      icon: <FiPackage />,
    },
    {
      label: "Id Produk",
      value: data.id_produk || "-",
      icon: <FiHash />,
    },
  ];

  if (variantValue) {
    specs.splice(1, 0, {
      label: variantLabel,
      value: variantValue,
      icon: <FiTag />,
    });
  }

  return (
    <div className="not-prose mx-auto w-full max-w-4xl space-y-4">
      <Link
        to={basePath}
        className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-4 py-2 text-sm font-semibold text-rose-600 shadow-lg shadow-slate-950/10 backdrop-blur hover:bg-white"
      >
        <FiArrowLeft />
        Kembali
      </Link>

      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
        <div className="grid gap-0 md:grid-cols-[320px_minmax(0,1fr)]">
          <div className="bg-slate-100">
            <img
              src={data.gambar_url || DEFAULT_PRODUCT_IMAGE}
              alt={data.nama || "Produk"}
              className="aspect-[4/3] h-full max-h-[360px] w-full object-cover"
              onError={(event) => {
                event.currentTarget.src = DEFAULT_PRODUCT_IMAGE;
              }}
            />
          </div>

          <div className="flex min-h-[360px] flex-col gap-4 p-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {data.kategori || "Tanpa kategori"}
                </span>
                {variantValue && (
                  <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
                    {variantValue}
                  </span>
                )}
              </div>
              <h1 className="m-0 text-xl font-bold leading-tight text-slate-950 sm:text-2xl">
                {data.nama || "Produk tanpa nama"}
              </h1>
              <p className="m-0 text-xl font-bold text-slate-950">
                {formatPrice(data.harga)}
              </p>
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2"
                >
                  <div className="mb-1 flex items-center gap-2 text-[11px] font-semibold uppercase text-slate-500">
                    {spec.icon}
                    {spec.label}
                  </div>
                  <div className="break-words text-sm font-semibold leading-5 text-slate-900">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>

            <section className="space-y-1">
              <h2 className="m-0 text-sm font-semibold text-slate-950">
                Deskripsi
              </h2>
              <p className="m-0 whitespace-pre-line text-sm leading-6 text-slate-600">
                {data.deskripsi || "Belum ada deskripsi produk."}
              </p>
            </section>

            {(showCustomerActions || isAdministrator) && (
              <div className="mt-auto flex flex-wrap justify-end gap-2">
                {showCustomerActions && (
                  <Link to={`/wishlist/add?produk_ref=${data.base_id_produk ?? data.id_produk}`}>
                    <Button size="sm" variant="primary">
                      Tambah Wishlist
                    </Button>
                  </Link>
                )}
                {showCustomerActions && (
                  <Link to={`/reviewandrating/add?produk_ref=${data.base_id_produk ?? data.id_produk}`}>
                    <Button size="sm" variant="secondary">
                      Tulis Review
                    </Button>
                  </Link>
                )}
                {showCustomerActions && (
                  <Link to={`/preorder/add?produk_ref=${data.base_id_produk ?? data.id_produk}`}>
                    <Button size="sm" variant="primary">
                      Pre-Order
                    </Button>
                  </Link>
                )}
                {isAdministrator && (
                  <>
                    <Link to={`${basePath}/${data.id_produk}/edit`}>
                      <Button size="sm" variant="secondary">
                        <FiEdit2 />
                        Edit
                      </Button>
                    </Link>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setShowDeleteModal(true)}
                    >
                      <FiTrash2 />
                      Delete
                    </Button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Modal
        isShow={showDeleteModal}
        title={deleteTitle || "Konfirmasi hapus produk"}
        text="Produk yang dihapus tidak akan tampil lagi di katalog."
      >
        <Button
          id="batal"
          variant="tertiary"
          onClick={() => setShowDeleteModal(false)}
        >
          Batal
        </Button>
        <Button variant="secondary" onClick={onDelete}>
          Konfirmasi
        </Button>
      </Modal>
    </div>
  );
};

export default ProductDetailView;
