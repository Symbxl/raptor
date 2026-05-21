// ---------------------------------------------------------------------------
// Site configuration — central place for business info and integrations.
// ---------------------------------------------------------------------------

// Lead form delivery. Create a free form at https://formspree.io, then paste
// your endpoint here (looks like "https://formspree.io/f/abcdwxyz").
// Until this is set, the form falls back to opening the visitor's email client.
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/your-form-id";

export const BUSINESS = {
  name: "Raptor Roofing",
  tagline: "Building Communities",
  phone: "801-318-3896",
  phoneHref: "tel:+18013183896",
  smsHref: "sms:+18013183896",
  email: "office@xraptorroofing.com",
  address: "198 W 3450 N #103, Spanish Fork, UT 84663",
  addressShort: "Spanish Fork, UT",
  hours: [
    { label: "Office", value: "Mon–Fri, 9am – 5pm" },
    { label: "Sales", value: "Mon–Sat, 9am – 9pm" },
  ],
  foundedYear: 2020,
  facebook: "https://www.facebook.com/",
  instagram: "https://www.instagram.com/",
  serviceArea:
    "Utah County, Salt Lake County, and the surrounding communities of Cache, Sanpete, Juab, Washington, and Carbon counties.",
  cities: [
    "Provo", "Orem", "Spanish Fork", "Springville", "Salem", "Lehi",
    "Draper", "South Jordan", "Midvale", "Cottonwood Heights", "Salt Lake City",
  ],
};
