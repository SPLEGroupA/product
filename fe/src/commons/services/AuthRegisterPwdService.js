import axios from "axios";
import environment from "@/commons/utils/environment";

class AuthRegisterPwdService {
  static call = async (params = {}) => {
    return axios.post(`${environment.rootApi}/auth/register`, params);
  };
}

export default AuthRegisterPwdService;
