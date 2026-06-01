import axios from "axios";
import environment from "@/commons/utils/environment";

class AuthLoginPwdService {
  static call = async (params = {}) => {
    return axios.post(`${environment.rootApi}/auth/login/pwd`, params);
  };
}

export default AuthLoginPwdService;
