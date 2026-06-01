import React, { useEffect } from "react";
import PropTypes from "prop-types";
import tokenManager from "@/commons/utils/token";
import UseTokenKeepLogin from "@/commons/utils/tokenKeepLoginFunc";
import AuthLoginPwdService from "@/commons/services/AuthLoginPwdService";
import AuthRegisterPwdService from "@/commons/services/AuthRegisterPwdService";
import { notifyError } from "@/commons/utils/toaster";

const AuthContext = React.createContext(null);

export const LOADING_STATUS = {
  INITIAL: "INITIAL",
  LOADING: "LOADING",
  LOADED: "LOADED",
  FAILED: "FAILED",
};

const normalizePermissions = (allowedPermissions) => {
  if (Array.isArray(allowedPermissions)) {
    return allowedPermissions.length ? allowedPermissions : ["customer"];
  }
  if (typeof allowedPermissions === "string") {
    const permissions = allowedPermissions
      .split(",")
      .map((permission) => permission.trim())
      .filter(Boolean);
    return permissions.length ? permissions : ["customer"];
  }
  return ["customer"];
};

export const AuthProvider = ({ children }) => {
  const { setToken, getToken, clearToken, isTokenExist } = tokenManager();
  const {
    setTokenKeepLogin,
    clearTokenKeepLogin,
    isTokenKeepLoginExist,
    getTokenKeepLoginPayload,
  } = UseTokenKeepLogin();

  const isKeepLogin = () => {
    if (isTokenKeepLoginExist() && isTokenExist()) {
      const payload = getTokenKeepLoginPayload();
      if (payload.email) {
        return true;
      }
    }
    return false;
  };

  const getPermissions = () => {
    if (isTokenKeepLoginExist() && isTokenExist()) {
      const payload = getTokenKeepLoginPayload();
      if (payload.permissions) {
        return normalizePermissions(payload.permissions);
      }
    }
    return null;
  };

  const getCurrentUser = () => {
    if (isTokenKeepLoginExist() && isTokenExist()) {
      const payload = getTokenKeepLoginPayload();
      if (payload?.email) {
        return {
          email: payload.email,
          name: payload.name || payload.fullName || payload.email,
        };
      }
    }
    return null;
  };

  const [permissions, setPermissions] = React.useState(getPermissions);
  const [currentUser, setCurrentUser] = React.useState(getCurrentUser);
  const [isAuthenticated, setIsAuthenticated] = React.useState(isKeepLogin);

  const checkPermission = (permissionNeeded) => {
    if (permissions && isAuthenticated) {
      if (permissions.includes("administrator")) {
        return true;
      } else if (permissionNeeded instanceof Array) {
        return permissions.some((r) => permissionNeeded.indexOf(r) >= 0);
      } else if (permissions.includes(permissionNeeded)) {
        return true;
      }
    }
    return false;
  };

  useEffect(() => {}, [isAuthenticated]);
  useEffect(() => {}, [permissions]);

  const loginPassword = async (params) => {
    try {
      const data = await AuthLoginPwdService.call({
        email: params.email,
        password: params.password,
      });
      var status = data["status"];
      var tokenId = data["data"]["data"] ? data["data"]["data"]["token"] : [];
      var allowedPermissions = data["data"]["data"]
        ? data["data"]["data"]["allowedPermissions"]
        : [];
      var tokenKeepLogin = data["data"]["data"]
        ? data["data"]["data"]["token_keep_login"]
        : [];
      if (
        tokenId == [] ||
        !tokenId ||
        tokenKeepLogin == [] ||
        !tokenKeepLogin ||
        status != 200
      ) {
        return false;
      }
      login(tokenId, tokenKeepLogin);
      setPermissions(normalizePermissions(allowedPermissions));
      setCurrentUser(getCurrentUser());
      return true;
    } catch (error) {
      notifyError(error);
      return false;
    }
  };

  const registerPassword = async (params) => {
    try {
      const data = await AuthRegisterPwdService.call({
        name: params.name,
        email: params.email,
        password: params.password,
      });
      var status = data["status"];
      var tokenId = data["data"]["data"] ? data["data"]["data"]["token"] : [];
      var allowedPermissions = data["data"]["data"]
        ? data["data"]["data"]["allowedPermissions"]
        : [];
      var tokenKeepLogin = data["data"]["data"]
        ? data["data"]["data"]["token_keep_login"]
        : [];

      if (
        tokenId == [] ||
        !tokenId ||
        tokenKeepLogin == [] ||
        !tokenKeepLogin ||
        status != 200
      ) {
        return false;
      }

      login(tokenId, tokenKeepLogin);
      setPermissions(normalizePermissions(allowedPermissions));
      setCurrentUser(getCurrentUser());
      return true;
    } catch (error) {
      notifyError(error);
      return false;
    }
  };

  const login = (token, tokenKeepLogin, callback) => {
    setToken(token);
    if (tokenKeepLogin) {
      setTokenKeepLogin(tokenKeepLogin);
    }
    setIsAuthenticated(true);
    setCurrentUser(getCurrentUser());
    if (callback) {
      callback();
    }
  };

  const logout = () => {
    // Clear tokens and reset state
    clearToken();
    clearTokenKeepLogin();
    setIsAuthenticated(false);
    setPermissions(null);
    setCurrentUser(null);
  };

  const getAuthValue = () => {
    return isAuthenticated;
  };

  const value = {
    permissions,
    currentUser,
    isAuthenticated,
    login,
    loginPassword,
    registerPassword,
    logout,
    getAuthValue,
    checkPermission,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within a AuthProvider");
  }
  return context;
};

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default useAuth;
