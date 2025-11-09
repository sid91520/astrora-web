import { getUTM } from "./getUTM";

export const requestHeader = (cookies: string = "") => {
  const isServerSide = typeof window === "undefined";
  const cookieStore = isServerSide ? cookies : document?.cookie;

  const cookieObj = cookieStore
    .split(";")
    .map((v) => v.split("="))
    .reduce((acc: any, v) => {
      acc[decodeURIComponent(v[0]?.trim() ?? "")] = decodeURIComponent(
        v[1]?.trim() ?? "",
      );
      return acc;
    }, {});

  const AccessToken = cookieObj?.token;
  const RefreshToken = cookieObj?.refreshToken;
  const PartnerRef = cookieObj?.partnerRef;
  const userIp = cookieObj?.userIp;
  const SessionId = cookieObj?.["x-session-id"];

  return {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    Accept: "*/*",
    "Accept-Encoding": "gzip,deflate",
    "Accept-Language": "en-US,en;q=0.5",
    Authorization: cookieObj?.token,
    ...(!!AccessToken && { AccessToken }),
    ...(!!RefreshToken && { RefreshToken }),
    ...(!!PartnerRef && { PartnerRef }),
    ...(!!userIp && { userIp }),
    ...(!!SessionId && { "x-session-id": SessionId }),
    ...getUTM(cookieObj),
    ...{
      cf_page_source:
        typeof window === "undefined" ? "" : window?.location?.pathname,
    },
  };
};
