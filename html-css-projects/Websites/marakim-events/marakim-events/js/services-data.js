// ===================================================
// MarakiM Events — Service category data
// Add a new category by adding a new key here.
// Replace placeholder image URLs with real photography.
// ===================================================

const SERVICES_DATA = {
  "weddings": {
    name: "Weddings",
    tagline: "A day built entirely around the two of you.",
    heroImage: "https://placehold.co/1600x700/1a1a1a/D4AF37?text=Weddings",
    description: "From full-scale reception styling to intimate elopements, we handle the décor, florals, table settings and flow of the day so you can actually be present for it.",
    includes: [
      "Venue styling & décor",
      "Table settings and centrepieces",
      "Floral arrangements",
      "Setup and breakdown on the day",
      "On-the-day coordination"
    ],
    gallery: [
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Wedding+1", alt: "Wedding reception styled by MarakiM Events" },
      { src: "https://placehold.co/600x450/2a2a2a/D4AF37?text=Wedding+2", alt: "Wedding table setting by MarakiM Events" },
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Wedding+3", alt: "Wedding floral arrangement by MarakiM Events" },
      { src: "https://placehold.co/600x450/2a2a2a/D4AF37?text=Wedding+4", alt: "Wedding ceremony backdrop by MarakiM Events" },
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Wedding+5", alt: "Wedding decor detail by MarakiM Events" },
      { src: "https://placehold.co/600x450/2a2a2a/D4AF37?text=Wedding+6", alt: "Wedding venue styling by MarakiM Events" }
    ]
  },

  "birthdays": {
    name: "Birthdays",
    tagline: "Every age, every theme, done properly.",
    heroImage: "https://placehold.co/1600x700/2a2a2a/D4AF37?text=Birthdays",
    description: "From first birthdays to milestone celebrations, we style the space, the table and the details so the day feels as special as the person it's for.",
    includes: [
      "Themed décor & backdrops",
      "Balloon and floral styling",
      "Table and cake table setup",
      "Setup and breakdown on the day"
    ],
    gallery: [
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Birthday+1", alt: "Birthday party styling by MarakiM Events" },
      { src: "https://placehold.co/600x450/2a2a2a/D4AF37?text=Birthday+2", alt: "Birthday balloon backdrop by MarakiM Events" },
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Birthday+3", alt: "Birthday cake table by MarakiM Events" },
      { src: "https://placehold.co/600x450/2a2a2a/D4AF37?text=Birthday+4", alt: "Birthday themed decor by MarakiM Events" }
    ]
  },

  "funerals": {
    name: "Funerals",
    tagline: "Dignified, respectful arrangements, handled with care.",
    heroImage: "https://placehold.co/1600x700/1a1a1a/D4AF37?text=Funerals",
    description: "We take care of venue setup, floral tributes and catering logistics with sensitivity, so your family can focus on each other.",
    includes: [
      "Venue and tent setup",
      "Floral tributes",
      "Seating arrangement",
      "Catering coordination"
    ],
    gallery: [
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Funeral+1", alt: "Funeral service setup by MarakiM Events" },
      { src: "https://placehold.co/600x450/2a2a2a/D4AF37?text=Funeral+2", alt: "Funeral floral tribute by MarakiM Events" },
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Funeral+3", alt: "Funeral seating arrangement by MarakiM Events" }
    ]
  },

  "baby-showers": {
    name: "Baby Showers",
    tagline: "Soft, celebratory styling for the newest arrival.",
    heroImage: "https://placehold.co/1600x700/2a2a2a/D4AF37?text=Baby+Showers",
    description: "Gentle colour palettes, sweet table styling and backdrop designs to welcome baby in style.",
    includes: [
      "Themed backdrop & décor",
      "Sweet/dessert table styling",
      "Balloon arrangements",
      "Setup and breakdown on the day"
    ],
    gallery: [
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Baby+Shower+1", alt: "Baby shower styling by MarakiM Events" },
      { src: "https://placehold.co/600x450/2a2a2a/D4AF37?text=Baby+Shower+2", alt: "Baby shower dessert table by MarakiM Events" },
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Baby+Shower+3", alt: "Baby shower backdrop by MarakiM Events" }
    ]
  },

  "intimate-gatherings": {
    name: "Intimate Gatherings",
    tagline: "Small in size, never small in detail.",
    heroImage: "https://placehold.co/1600x700/1a1a1a/D4AF37?text=Intimate+Gatherings",
    description: "For dinners, engagements and get-togethers with the people who matter most — styled with the same care as our larger events.",
    includes: [
      "Table & seating styling",
      "Ambient lighting and décor",
      "Floral accents",
      "Setup and breakdown on the day"
    ],
    gallery: [
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Gathering+1", alt: "Intimate gathering styling by MarakiM Events" },
      { src: "https://placehold.co/600x450/2a2a2a/D4AF37?text=Gathering+2", alt: "Intimate dinner table setup by MarakiM Events" },
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Gathering+3", alt: "Intimate gathering decor by MarakiM Events" }
    ]
  },

  "confirmations": {
    name: "Confirmations",
    tagline: "Meaningful milestones, styled with grace.",
    heroImage: "https://placehold.co/1600x700/2a2a2a/D4AF37?text=Confirmations",
    description: "Elegant, understated styling for confirmation celebrations — from the ceremony space to the reception table.",
    includes: [
      "Venue styling & décor",
      "Table settings",
      "Floral arrangements",
      "Setup and breakdown on the day"
    ],
    gallery: [
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Confirmation+1", alt: "Confirmation event styling by MarakiM Events" },
      { src: "https://placehold.co/600x450/2a2a2a/D4AF37?text=Confirmation+2", alt: "Confirmation table setting by MarakiM Events" },
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Confirmation+3", alt: "Confirmation decor detail by MarakiM Events" }
    ]
  },

  "catering": {
    name: "Catering",
    tagline: "Food and presentation that matches the occasion.",
    heroImage: "https://placehold.co/1600x700/1a1a1a/D4AF37?text=Catering",
    description: "Full catering service styled to match your event, from grazing tables to plated meals.",
    includes: [
      "Menu planning",
      "Food styling & presentation",
      "Serving staff coordination",
      "Setup and breakdown on the day"
    ],
    gallery: [
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Catering+1", alt: "Catering setup by MarakiM Events" },
      { src: "https://placehold.co/600x450/2a2a2a/D4AF37?text=Catering+2", alt: "Grazing table by MarakiM Events" },
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Catering+3", alt: "Plated meal styling by MarakiM Events" }
    ]
  },

  "graduation": {
    name: "Graduation",
    tagline: "Celebrating the milestone, in style.",
    heroImage: "https://placehold.co/1600x700/2a2a2a/D4AF37?text=Graduation",
    description: "Photo-ready backdrops and party styling to mark the achievement properly.",
    includes: [
      "Themed backdrop & décor",
      "Photo area styling",
      "Balloon arrangements",
      "Setup and breakdown on the day"
    ],
    gallery: [
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Graduation+1", alt: "Graduation party styling by MarakiM Events" },
      { src: "https://placehold.co/600x450/2a2a2a/D4AF37?text=Graduation+2", alt: "Graduation photo backdrop by MarakiM Events" },
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Graduation+3", alt: "Graduation decor detail by MarakiM Events" }
    ]
  },

  "matric-dances": {
    name: "Matric Dances",
    tagline: "A grand entrance, done right.",
    heroImage: "https://placehold.co/1600x700/1a1a1a/D4AF37?text=Matric+Dances",
    description: "From send-off décor to photo backdrops, we style the send-off so the night starts on the right note.",
    includes: [
      "Send-off backdrop & décor",
      "Photo area styling",
      "Red carpet & signage",
      "Setup and breakdown on the day"
    ],
    gallery: [
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Matric+Dance+1", alt: "Matric dance send-off styling by MarakiM Events" },
      { src: "https://placehold.co/600x450/2a2a2a/D4AF37?text=Matric+Dance+2", alt: "Matric dance backdrop by MarakiM Events" },
      { src: "https://placehold.co/600x450/1a1a1a/D4AF37?text=Matric+Dance+3", alt: "Matric dance photo area by MarakiM Events" }
    ]
  }
};
