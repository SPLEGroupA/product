import React from "react";
import Menu, { MenuItem } from "../Menu";
import Brand from "../Brand";
import { GoX } from "react-icons/go";
import { FiLogOut } from "react-icons/fi";
import useNavigation from "./useNavigation";
import { Link } from "react-router";
import useAuth from "@/commons/auth";
import Button from "../Button";
import { Icon } from "@/icons"
import loadPlugin from "@/pluginLoader";

const assetsPlugin = loadPlugin('assets');

const sidebarLogoSrc = assetsPlugin?.logo?.('sidebar');
const logoSrc = sidebarLogoSrc !== undefined
  ? sidebarLogoSrc
  : assetsPlugin?.logo?.('navbar');

const Sidebar = () => {
  const { checkPermission, currentUser } = useAuth();
  const { handleLogout, isAuthenticated, navbarMenus } = useNavigation();
  const userLabel = currentUser?.name || currentUser?.email || "Pengguna";

  return (
    <div className="drawer-side z-50">
      <label
        htmlFor="navigation-sidebar"
        aria-label="close navigation sidebar"
        className="drawer-overlay"
      ></label>
      <div className="bg-base-100 h-screen w-80 flex flex-col">
        <div className="flex justify-between items-center p-4 border-base-300 border-b">
          <Brand logoSrc={logoSrc} />
          <label
            htmlFor="navigation-sidebar"
            aria-label="close navigation sidebar"
            className="btn btn-square btn-ghost"
          >
            <Icon id="exit-sidebar" fallback={<GoX className="text-2xl" />} />
          </label>
        </div>

        <div className="h-full overflow-y-auto">
          <Menu>
            {navbarMenus.map((menu) => (
              <MenuItem
                key={menu.id}
                {...menu}
                sidebarToggleId="navigation-sidebar"
                isCollapsed
                checkPermission={checkPermission}
              />
            ))}
          </Menu>
        </div>

        <div className="p-4 sticky bottom-0 bg-base-100">
          {isAuthenticated ? (
            <div className="space-y-3">
              <div className="rounded-lg border border-base-300 bg-base-200 px-3 py-2">
                <p className="m-0 truncate text-sm font-semibold">{userLabel}</p>
                <p className="m-0 truncate text-xs opacity-70">
                  {currentUser?.email || "-"}
                </p>
              </div>
              <button
                className="btn btn-error btn-outline items-center w-full gap-2 normal-case"
                onClick={handleLogout}
              >
                <Icon id="log-out" fallback={<FiLogOut className="w-5 h-5" />} />
                Keluar
              </button>
            </div>
          ) : (
            <Link to="/login">
              <Button id="log-in" className="w-full" variant="primary">Login</Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

Sidebar.propTypes = {};

export default Sidebar;
