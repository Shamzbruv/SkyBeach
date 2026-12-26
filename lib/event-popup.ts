/** The popup stops at midnight on 1 January 2027 in Jamaica (UTC-05:00, no daylight saving). */
export const EVENT_POPUP_ENDS_AT = "2027-01-01T00:00:00-05:00";
export const EVENT_POPUP_ENDS_AT_MS = Date.parse(EVENT_POPUP_ENDS_AT);

export const isEventPopupActive = (now: number) => now < EVENT_POPUP_ENDS_AT_MS;

export const eventPopup = {
  title: "New Year's Eve at Sky Beach",
  image: { src: "/images/new-years-eve-2026.webp", width: 1199, height: 1312 },
  alt: "Sky Beach Restaurant & Bar New Year's Eve party, December 31, 2026, 8 p.m. to 12 a.m. Kurt Star on Sax, T. Rizzy and special guest Tenshon, with music by DJ Ghost.",
  whatsappMessage: "Hi Sky Beach, I will be there for the New Year's Eve party on December 31, 2026!",
};
