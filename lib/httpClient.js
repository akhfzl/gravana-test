import http from "k6/http";

export const RequestGet = (url, params = {}) => {
  return http.get(url, params);
};
