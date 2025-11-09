import { parse, serialize } from "cookie";

// Set a cookie
export const setCookie = (
  name: string,
  value: string,
  options: {
    maxAge?: number;
    path?: string;
    domain?: string;
    secure?: boolean;
    httpOnly?: boolean;
  } = {},
) => {
  const serialized = serialize(name, value, {
    maxAge: options.maxAge || 3600,
    path: options.path || "/",
    domain: options.domain,
    secure: options.secure || process.env.NODE_ENV === "production",
    httpOnly: options.httpOnly || false,
  });
  document.cookie = serialized;
};

// Get all cookies
export const getCookies = (): Record<string, string | undefined> => {
  return parse(document.cookie || "");
};

// Get a specific cookie by name
export const getCookie = (name: string): string | undefined => {
  const cookies = getCookies();
  return cookies[name];
};

export const parseCookie = (str: string): Record<string, string> =>
  str
    .split(";")
    .map((v) => v.split("="))
    .reduce((acc: any, v) => {
      acc[decodeURIComponent(v[0]?.trim() ?? "")] = decodeURIComponent(
        v[1]?.trim() ?? "",
      );
      return acc;
    }, {});
