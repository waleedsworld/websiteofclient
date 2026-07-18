// Central source of truth for the restaurant's contact details.
// Keeping these in one place means a phone number or address change is a
// one-line edit instead of a site-wide find-and-replace.

export const RESTAURANT = {
  name: "Shahi Dera Restaurant",
  tagline: "Authentic Pakistani Cuisine",
  phone: "+61 412 655 561",
  phoneHref: "tel:+61412655561",
  addressLine1: "969-971 Canterbury Road",
  addressLine2: "Lakemba 2195, Sydney",
  address: "969-971 Canterbury Road, Lakemba 2195, Sydney",
  // Deep link that opens turn-by-turn directions in the visitor's maps app.
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=969-971+Canterbury+Road+Lakemba+NSW+2195+Australia",
  hours: {
    weekdays: "Monday - Friday: 8:00 AM - 11:00 PM",
    weekends: "Saturday - Sunday: 8:00 AM - 12:00 AM",
  },
} as const
