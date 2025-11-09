import { trackSnowPlowEvent } from "./snowplow";
import { parseCookie } from "./cookies";
import { getUTM } from "./getUTM";
declare global {
  interface Window {
    Moengage: {
      initialize: (config: any) => void;
      track_event: (eventName: string, properties?: any) => void;
      add_unique_user_id?: any;
      add_mobile?: any;
      add_email?: any;
      destroy_session?: any;
    };
  }
}

const cookie = typeof window === "undefined" ? "" : document?.cookie || "";
const cookieObj = parseCookie(cookie);
const utm = getUTM(cookieObj);

let deviceInfo;
if (typeof window === "undefined") {
  deviceInfo = "null";
} else {
  deviceInfo = window.innerWidth > 640 ? "desktop" : "mobile";
}

export const moengageLoadEvent = (eventName: string, properties?: any) => {
  const snowplowProperties = {
    ...properties,
    ...(!!utm && utm),
  };

  const moeProperties = {
    ...properties,
    ...(!!utm && utm),
    platform: "web",
    device_type: deviceInfo,
  };

  try {
    trackSnowPlowEvent(eventName, snowplowProperties);
    if (typeof window !== "undefined") {
      window.addEventListener("MOE_LIFECYCLE", function (e: any) {
        if (e.detail.name === "SETTINGS_FETCHED") {
          window.Moengage?.track_event(eventName, moeProperties);
        }
      });
}
  } catch (error) {
    console.error("Error in load event", error);
  }
};

export const moengageSetUID = (memberId: string, mobileNumber: string) => {
  try {
    if (typeof window !== "undefined") {
      window.Moengage.add_unique_user_id(memberId).then(() => {
        window.Moengage.add_mobile(mobileNumber);
      });
    }
  } catch (error) {
    /* eslint-disable no-console */
    console.error("Error fetching data", error);
  }
};

export const moengageEvent = (event: string, payload?: any) => {
  const snowplowProperties = {
    ...payload,
    ...(!!utm && utm),
  };

  const moeProperties = {
    ...payload,
    ...(!!utm && utm),
    platform: "web",
    device_type: deviceInfo,
  };

  try {
    trackSnowPlowEvent(event, snowplowProperties);
    if (typeof window !== "undefined") {
      window.Moengage?.track_event(event, moeProperties);
    }
  } catch (error) {
    /* eslint-disable no-console */
    console.error("Error fetching data from:", error);
  }
};

export const moengagePageViewEvent = (event: string, payload?: any) => {
  const snowplowProperties = {
    ...payload,
    ...(!!utm && utm),
  };
  const moeProperties = {
    ...payload,
    ...(!!utm && utm),
    platform: "web",
    device_type: deviceInfo,
  };

  try {
    trackSnowPlowEvent(event, snowplowProperties);
    if (typeof window !== "undefined") {
      window.Moengage?.track_event(event, moeProperties);
      // eslint-disable-next-line func-names
      window.addEventListener("MOE_LIFECYCLE", function (e: any) {
        if (e.detail.name === "SETTINGS_FETCHED") {
          window.Moengage?.track_event(event, moeProperties);
        }
      });
    }
  } catch (error) {
    /* eslint-disable no-console */
    console.error("Error fetching data", error);
  }
};
