// NALA Gloucester's address, phone and opening hours (shown in the footer, FAQ and the closing call to action).
// The email is still a placeholder. The hours are kept in parts so the call to action can list them row by row.
const days = "Monday to Sunday";
const times = "12 until 10.30";

export const details = {
  address: ["19 Worcester Street,", "Gloucester GL1 3AJ"],
  phone: "07572 414837",
  email: "table@nala.restaurant",
  days,
  times,
  hours: `${days}, ${times}.`,
};

// The same details in machine-readable form for search engines (structured data, sitemap, robots.txt and
// social previews). Keep it in step with `details` above, and set NEXT_PUBLIC_SITE_URL to
// the live address when the site is deployed.
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nala.restaurant",
  name: "NALA",
  telephone: "+44 7572 414837",
  address: {
    streetAddress: "19 Worcester Street",
    addressLocality: "Gloucester",
    postalCode: "GL1 3AJ",
    addressCountry: "GB",
  },
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  opens: "12:00",
  closes: "22:30",
};
