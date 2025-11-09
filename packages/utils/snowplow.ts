import {
  newTracker,
  trackSelfDescribingEvent,
} from "@snowplow/browser-tracker";

export function initializeSnowplowTracker(collectorUrl: string, appId: string) {
  newTracker("sp1", collectorUrl, {
    appId,
    plugins: [],
  });
}

const getSegment = () => {
  const segments = typeof window === "undefined" ? "" : window.location.pathname.split("/");
  return segments[1];
};

const extractCookie = () => {
  const cookieString =
    typeof window === "undefined" ? "" : document?.cookie || "";

  const cookies = cookieString.split("; ");
  // Find the memberId cookie
  const memberIdCookie = cookies.find((cookie) =>
    cookie.startsWith("memberID="),
  );

  const memberId = memberIdCookie?.split("=")[1];

  return {
    uuid: memberId ?? "",
  };
};

export const trackSnowPlowEvent = (eventName: string, eventData?: any) => {
  const { uuid } = extractCookie();
  const moduleName = getSegment() ?? "home";
  const event = {
    name: eventName,
    schema_version: 1.0,
    create_time: new Date().toISOString().slice(0, 19) + "Z",
    created_by: "user",
    uuid,
    app: "JJ",
    module: moduleName,
    platform: "web",
    payload: eventData,
  };

  const trackData = {
    event: {
      schema: `iglu:com.JJ/${moduleName}_1-0-0/jsonschema/1-0-0`,
      data: event,
    },
  };

  /**
   * Track the event using Snowplow tracker
   */
  trackSelfDescribingEvent(trackData);
};
