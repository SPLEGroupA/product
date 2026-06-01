import React from "react";
import { Link } from "react-router";
import { FiChevronDown, FiLogOut, FiMenu, FiUser } from "react-icons/fi";
import Brand from "../Brand";
import NavbarItem from "./NavbarItem";
import useNavigation from "./useNavigation";
import useAuth from "@/commons/auth";
import { Icon } from "@/icons"
import loadPlugin from "@/pluginLoader";

const assetsPlugin = loadPlugin('assets')

const logoSrc = assetsPlugin?.logo?.('navbar')

const Navbar = React.memo(function Navbar() {
  const { checkPermission, currentUser, permissions } = useAuth();
  const { handleLogout, isAuthenticated, isNotAuthPage, navbarMenus } =
    useNavigation();
  const userLabel = currentUser?.name || currentUser?.email || "Pengguna";

  return (
    <nav className="sticky top-0 navbar justify-between w-full py-0 px-4 bg-primary text-primary-content z-20 shadow-xl">
      <Brand logoSrc={logoSrc} />
      {isNotAuthPage && (
        <div className="menu-horizontal p-2 hidden lg:flex lg:flex-wrap">
          {navbarMenus.map((menu) => (
            <NavbarItem {...menu} key={menu.id} checkPermission={checkPermission} />
          ))}
          {!isAuthenticated && (
            <Link
              to={"/login"}
              className="btn btn-primary bg-base-100 text-base-content hover:text-base-primary"
            >
              <Icon id="log-in" />
              Masuk
            </Link>
          )}
        </div>
      )}
      {isAuthenticated && (
        <div className="dropdown dropdown-end hidden lg:block">
          <button
            tabIndex={0}
            className="btn btn-ghost flex-nowrap items-center gap-2 text-primary-content normal-case"
          >
            <Icon id="user" fallback={<FiUser className="w-5 h-5" />} />
            <span className="max-w-40 truncate">{userLabel}</span>
            <FiChevronDown className="h-4 w-4" />
          </button>
          <div
            tabIndex={0}
            className="dropdown-content z-30 mt-3 w-64 rounded-lg border border-slate-200 bg-base-100 p-3 text-base-content shadow-xl"
          >
            <div className="border-b border-slate-200 pb-3">
              <p className="m-0 truncate text-sm font-semibold">{userLabel}</p>
              <p className="m-0 truncate text-xs text-slate-500">
                {currentUser?.email || "-"}
              </p>
            </div>
            <button
              className="btn btn-ghost mt-3 w-full justify-start gap-2 text-error normal-case"
              onClick={handleLogout}
            >
              <Icon id="log-out" fallback={<FiLogOut className="w-5 h-5" />}/>
              Keluar
            </button>
          </div>
        </div>
      )}
      {isNotAuthPage && (
        <label
          htmlFor="navigation-sidebar"
          className="flex-none lg:hidden btn btn-square btn-ghost"
        >
          <Icon id="menu" fallback={<FiMenu className="w-6 h-6" />}/>
        </label>
      )}
    </nav>
  );
});

export default Navbar;
