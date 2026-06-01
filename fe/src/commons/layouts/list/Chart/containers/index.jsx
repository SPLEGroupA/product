import { Spinner } from "@/commons/components";

const ListContainerChartLayout = ({ title, isLoading, children }) => {
  return (
    <div className="mx-auto w-full max-w-screen-xl prose flex flex-col">
      <h2 className="text-center text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] sm:text-left">
        {title}
      </h2>
      <div className="not-prose">
        {isLoading ? (
          <div className="py-8 text-center">
            <Spinner />
          </div>
        ) : (
          (children ?? (
            <div className="rounded-lg border border-white/60 bg-white/90 px-4 py-8 text-center font-medium text-slate-700 shadow-lg backdrop-blur">
              Tidak ada data untuk ditampilkan
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ListContainerChartLayout;
