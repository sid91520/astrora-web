export const getUTM = (cookieObj: { [key: string]: string | undefined }) => {
  let utm_source;
  let utm_medium;
  let utm_campaign;
  let utm_content;

  if (cookieObj?.utm) {
    try {
      const utmObj = JSON.parse(cookieObj.utm as any);
      utm_source = utmObj.utm_source;
      utm_medium = utmObj.utm_medium;
      utm_campaign = utmObj.utm_campaign;
      utm_content = utmObj.utm_content;
    } catch (error) {
      /* eslint-disable no-console */
      console.warn("Invalid JSON in cookieObj.utm:", error);
      // Handle the error, maybe set default values or take some other action
    }
  }

  return {
    ...{ utm_source: utm_source ?? "direct" },
    ...{ utm_medium: utm_medium ?? "none" },
    ...{ utm_campaign: utm_campaign ?? "none" },
    ...{ utm_content: utm_content ?? "none" },
  };
};
