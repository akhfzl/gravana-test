import { checks, httpClient } from "../lib/index.js";

export const optionsFile = JSON.parse(open("../config/stress.options.json"));
const baseUrl = __ENV.BASE_URL || "https://smartidapp.co.id/";

export const HomePageSmartIDApp = () => {
  const res = httpClient.RequestGet(baseUrl);
  checks.basicChecks(res);
};

export const LoginPageSmartIDApp = () => {
  const res = httpClient.RequestGet(`${baseUrl}/auth?redirect=`);
  checks.basicChecks(res);
};
