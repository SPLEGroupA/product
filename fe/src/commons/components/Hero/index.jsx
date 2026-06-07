import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router";

const Hero = ({ banner }) => {
  return (
    <div
      className="hero min-h-[calc(100vh-4rem)] bg-cover bg-center"
      style={{ backgroundImage: `url("${banner}")` }}
    >
      <div className="hero-overlay bg-black/55"></div>
      <div className="hero-content w-full justify-start px-6 text-left text-neutral-content sm:px-12 lg:px-24">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-rose-100">
            Anime Commerce Core
          </p>
          <h1 className="mb-5 text-4xl font-bold leading-tight sm:text-6xl">
            Anime Core
          </h1>
          <p className="mb-7 max-w-xl text-base leading-7 text-slate-100 sm:text-lg">
            Kelola katalog produk anime, review pelanggan, wishlist, dan pre-order dalam satu pengalaman inti.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/katalogproduk">
              <button className="btn btn-primary">Lihat Katalog</button>
            </Link>
            <Link to="/preorder">
              <button className="btn border-white/70 bg-white/10 text-white hover:bg-white hover:text-slate-950">
                Lihat Pre-Order
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
Hero.propTypes = {
  banner: PropTypes.string.isRequired,
};

export default Hero;
