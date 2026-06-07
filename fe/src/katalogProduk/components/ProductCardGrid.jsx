import React from "react";
import { Link } from "react-router";
import { Button } from "@/commons/components";
import { useAuth } from "@/commons/auth";
import {
  FiChevronLeft,
  FiChevronRight,
  FiChevronsLeft,
  FiChevronsRight,
} from "react-icons/fi";

export const DEFAULT_PRODUCT_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 384">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f8fafc"/>
          <stop offset="1" stop-color="#e2e8f0"/>
        </linearGradient>
      </defs>
      <rect width="640" height="384" fill="url(#bg)"/>
      <circle cx="320" cy="160" r="56" fill="#cbd5e1"/>
      <path d="M178 286l88-92 66 64 44-42 86 70H178z" fill="#94a3b8"/>
    </svg>
  `);

const formatPrice = (value) => {
  const amount = Number(value);
  if (Number.isNaN(amount)) return value || "-";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
};

const ProductCardGrid = ({
  items = [],
  basePath,
  badgeLabel,
  badgeFeatureName,
  enableCustomerActions = false,
}) => {
  const { isAuthenticated, checkPermission } = useAuth();
  const isAdministrator = checkPermission("administrator");
  const [page, setPage] = React.useState(1);
  const [itemsPerPage, setItemsPerPage] = React.useState(8);
  const [selectedCategory, setSelectedCategory] = React.useState("ALL");
  const safeItems = items ?? [];
  const categories = React.useMemo(() => {
    return Array.from(
      new Set(safeItems.map((product) => product.kategori).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b));
  }, [safeItems]);
  const filteredItems = React.useMemo(() => {
    if (selectedCategory === "ALL") return safeItems;
    return safeItems.filter((product) => product.kategori === selectedCategory);
  }, [safeItems, selectedCategory]);
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / itemsPerPage));
  const startIndex = (page - 1) * itemsPerPage;
  const currentItems = filteredItems.slice(startIndex, startIndex + itemsPerPage);

  React.useEffect(() => {
    setPage(1);
  }, [itemsPerPage, selectedCategory, safeItems.length]);

  const goToPage = (nextPage) => {
    setPage(Math.min(Math.max(nextPage, 1), totalPages));
  };

  return (
    <div className="rounded-xl border border-white/35 bg-slate-950/20 p-4 shadow-2xl shadow-slate-950/20 backdrop-blur-sm sm:p-5">
      <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 rounded-lg border border-white/55 bg-white/85 px-4 py-3 shadow-lg shadow-slate-950/10 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <span className="text-sm font-semibold text-slate-800">
          Filter katalog
        </span>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
          Kategori
          <select
            className="select select-bordered select-sm min-w-44 bg-white/95"
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            <option value="ALL">Semua kategori</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {currentItems.map((product) => {
          const badgeValue = badgeFeatureName ? product[badgeFeatureName] : null;
          const showCustomerActions = enableCustomerActions && isAuthenticated && !isAdministrator;
          const showEdit = isAdministrator;
          const actionGridClass =
            showCustomerActions ? "grid-cols-2 sm:grid-cols-4" : showEdit ? "grid-cols-2" : "grid-cols-1";

          return (
            <article
              key={product.id_produk}
              className="group overflow-hidden rounded-lg border border-white/70 bg-white/95 shadow-lg shadow-slate-950/10 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-950/15"
            >
              <div className="relative aspect-[5/3] bg-slate-100">
                <img
                  src={product.gambar_url || DEFAULT_PRODUCT_IMAGE}
                  alt={product.nama || "Produk"}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  onError={(event) => {
                    event.currentTarget.src = DEFAULT_PRODUCT_IMAGE;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />
                {badgeValue && (
                  <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-slate-800 shadow-sm backdrop-blur">
                    {badgeLabel ? `${badgeLabel}: ${badgeValue}` : badgeValue}
                  </span>
                )}
              </div>

              <div className="flex min-h-[214px] flex-col gap-3 p-4">
                <div>
                    <h3 className="m-0 line-clamp-2 text-base font-semibold leading-snug text-slate-950">
                      {product.nama || "Produk tanpa nama"}
                    </h3>
                    <p className="m-0 mt-1 truncate text-xs text-slate-500">
                      {product.kategori || "Tanpa kategori"}
                    </p>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="truncate text-sm font-bold text-slate-950">
                    {formatPrice(product.harga)}
                  </span>
                  <span className="shrink-0 rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
                    Stok {product.stok ?? "-"}
                  </span>
                </div>

                <p className="m-0 line-clamp-2 text-xs leading-5 text-slate-600">
                  {product.deskripsi || "Belum ada deskripsi produk."}
                </p>

                <div className={`mt-auto grid ${actionGridClass} gap-2`}>
                  <Link className="min-w-0" to={`${basePath}/${product.id_produk}`}>
                    <Button className="w-full px-2" size="sm" variant="secondary">Detail</Button>
                  </Link>
                  {showCustomerActions && (
                    <Link className="min-w-0" to={`/wishlist/add?produk_ref=${product.base_id_produk ?? product.id_produk}`}>
                      <Button className="w-full px-2" size="sm" variant="primary">Wishlist</Button>
                    </Link>
                  )}
                  {showCustomerActions && (
                    <Link className="min-w-0" to={`/reviewandrating/add?produk_ref=${product.base_id_produk ?? product.id_produk}`}>
                      <Button className="w-full px-2" size="sm" variant="secondary">Review</Button>
                    </Link>
                  )}
                  {showCustomerActions && (
                    <Link className="min-w-0" to={`/preorder/add?produk_ref=${product.base_id_produk ?? product.id_produk}`}>
                      <Button className="w-full px-2" size="sm" variant="primary">Pre-Order</Button>
                    </Link>
                  )}
                  {showEdit && (
                    <Link className="min-w-0" to={`${basePath}/${product.id_produk}/edit`}>
                      <Button className="w-full px-2" size="sm" variant="secondary">Edit</Button>
                    </Link>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex flex-col items-center justify-between gap-3 rounded-lg border border-white/55 bg-white/85 px-4 py-3 shadow-lg shadow-slate-950/10 backdrop-blur sm:flex-row">
        <span className="text-sm font-medium text-slate-700">
          Menampilkan {filteredItems.length ? startIndex + 1 : 0}-
          {Math.min(startIndex + itemsPerPage, filteredItems.length)} dari {filteredItems.length} produk
        </span>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            Item per halaman
            <select
              className="select select-bordered select-sm bg-white/95"
              value={itemsPerPage}
              onChange={(event) => setItemsPerPage(Number(event.target.value))}
            >
              <option value={6}>6</option>
              <option value={8}>8</option>
              <option value={12}>12</option>
            </select>
          </label>
          <div className="flex overflow-hidden rounded-md border border-slate-200">
            <button
              type="button"
              className="px-3 py-2 text-slate-500 disabled:bg-slate-100 disabled:text-slate-300"
              disabled={page === 1}
              onClick={() => goToPage(1)}
              title="Halaman pertama"
            >
              <FiChevronsLeft />
            </button>
            <button
              type="button"
              className="border-l border-slate-200 px-3 py-2 text-slate-500 disabled:bg-slate-100 disabled:text-slate-300"
              disabled={page === 1}
              onClick={() => goToPage(page - 1)}
              title="Halaman sebelumnya"
            >
              <FiChevronLeft />
            </button>
            <span className="border-l border-slate-200 px-4 py-2 text-sm text-slate-600">
              {page} / {totalPages}
            </span>
            <button
              type="button"
              className="border-l border-slate-200 px-3 py-2 text-slate-500 disabled:bg-slate-100 disabled:text-slate-300"
              disabled={page === totalPages}
              onClick={() => goToPage(page + 1)}
              title="Halaman berikutnya"
            >
              <FiChevronRight />
            </button>
            <button
              type="button"
              className="border-l border-slate-200 px-3 py-2 text-slate-500 disabled:bg-slate-100 disabled:text-slate-300"
              disabled={page === totalPages}
              onClick={() => goToPage(totalPages)}
              title="Halaman terakhir"
            >
              <FiChevronsRight />
            </button>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default ProductCardGrid;
