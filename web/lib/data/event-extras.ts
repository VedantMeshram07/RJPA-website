// Optional street addresses for events (the database has no address column yet).
// Key = event slug. Leave an event out and the address simply is not shown.
export const eventAddresses: Record<string, { mr?: string; en?: string }> = {
  "sample-guidance-camp": { mr: "नमुना पत्ता: राजापेठ, अमरावती ४४४६०१ (डमी)", en: "Sample address: Rajapeth, Amravati 444601 (dummy)" },
  "sample-book-drive": { mr: "नमुना पत्ता: गोकुळपेठ, नागपूर ४४००१० (डमी)", en: "Sample address: Gokulpeth, Nagpur 440010 (dummy)" },
  "sample-annual-meet": { mr: "नमुना पत्ता: कलोती नगर, अमरावती (डमी)", en: "Sample address: Kaloti Nagar, Amravati (dummy)" },
};
