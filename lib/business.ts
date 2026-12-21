/**
 * Single source of truth for the business name, address and phone (NAP).
 * Google matches these across the website, Google Business Profile and
 * directory listings, so every page and schema block reads them from here.
 * Keep them identical to the Google Business Profile.
 */

export const business = {
  name: "Injaazh",
  url: "https://injaazh.com",
  email: "hello@injaazh.com",
  phone: "+8801715974542",
  phoneDisplay: "+880 1715-974542",
  address: {
    street: "Hazi Akbal Ali Super Market",
    locality: "Pabna Sadar",
    region: "Pabna",
    postalCode: "6600",
    country: "BD",
    countryName: "Bangladesh",
  },
  timeZone: "Asia/Dhaka",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Injaazh, Hazi Akbal Ali Super Market, Pabna Sadar, Pabna 6600, Bangladesh"),
} as const;

export const businessAddressLine = `${business.address.street}, ${business.address.locality}, ${business.address.region} ${business.address.postalCode}, ${business.address.countryName}`;

export const postalAddressSchema = {
  "@type": "PostalAddress",
  streetAddress: business.address.street,
  addressLocality: business.address.locality,
  addressRegion: business.address.region,
  postalCode: business.address.postalCode,
  addressCountry: business.address.country,
} as const;
