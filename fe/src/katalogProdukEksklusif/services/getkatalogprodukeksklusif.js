import axios from "axios";
import tokenManager from "@/commons/utils/token";
import environment from "@/commons/utils/environment";
import { notifyError } from "@/commons/utils/toaster";

let inFlightRequest = null;
let inFlightKey = null;

const getkatalogprodukeksklusif = (params = {}) => {
	const { getToken } = tokenManager();
	const token = getToken();
	const paramsGet = { ...params, token };
	const requestKey = JSON.stringify(paramsGet);
	if (inFlightRequest && inFlightKey === requestKey) {
		return inFlightRequest;
	}
	inFlightKey = requestKey;
	inFlightRequest = axios.get(`${environment.rootApi}/call/katalogprodukeksklusif/list`, {
		params: paramsGet,		
		headers: {
			'Authorization': token,
		}
	}).catch((error) => {
		console.error(error);
		notifyError(error);
	}).finally(() => {
		inFlightRequest = null;
		inFlightKey = null;
	})
	return inFlightRequest;
} 

export default getkatalogprodukeksklusif
