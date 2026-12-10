// ===================================================
// MarakiM Events — Hire catalogue data
// price is a rough per-day hire rate in ZAR.
// ===================================================

const HIRE_DATA = {
  "furniture": {
    label: "Furniture",
    items: [
      { id: "f1", name: "Chiavari Chairs (Gold)", price: 25, unit: "per chair / day", image: "https://placehold.co/500x400/1a1a1a/D4AF37?text=Chiavari+Chair" },
      { id: "f2", name: "Round Guest Table (10-seater)", price: 180, unit: "per table / day", image: "https://placehold.co/500x400/2a2a2a/D4AF37?text=Round+Table" },
      { id: "f3", name: "Cocktail High Table", price: 150, unit: "per table / day", image: "https://placehold.co/500x400/1a1a1a/D4AF37?text=Cocktail+Table" },
      { id: "f4", name: "Lounge Suite Set", price: 950, unit: "per set / day", image: "https://placehold.co/500x400/2a2a2a/D4AF37?text=Lounge+Suite" }
    ]
  },
  "tableware": {
    label: "Tableware",
    items: [
      { id: "tw1", name: "Charger Plates (Gold Rim)", price: 8, unit: "per plate / day", image: "https://placehold.co/500x400/1a1a1a/D4AF37?text=Charger+Plate" },
      { id: "tw2", name: "Cutlery Set", price: 6, unit: "per setting / day", image: "https://placehold.co/500x400/2a2a2a/D4AF37?text=Cutlery+Set" },
      { id: "tw3", name: "Glassware Set", price: 10, unit: "per setting / day", image: "https://placehold.co/500x400/1a1a1a/D4AF37?text=Glassware" }
    ]
  },
  "tents": {
    label: "Tents",
    items: [
      { id: "tn1", name: "Stretch Tent (small)", price: 2200, unit: "per tent / day", image: "https://placehold.co/500x400/2a2a2a/D4AF37?text=Stretch+Tent" },
      { id: "tn2", name: "Marquee Tent (large)", price: 4500, unit: "per tent / day", image: "https://placehold.co/500x400/1a1a1a/D4AF37?text=Marquee+Tent" },
      { id: "tn3", name: "Clear-Roof Tent", price: 5200, unit: "per tent / day", image: "https://placehold.co/500x400/2a2a2a/D4AF37?text=Clear-Roof+Tent" }
    ]
  },
  "caterware": {
    label: "Caterware",
    items: [
      { id: "cw1", name: "Chafing Dish Set", price: 90, unit: "per set / day", image: "https://placehold.co/500x400/1a1a1a/D4AF37?text=Chafing+Dish" },
      { id: "cw2", name: "Serving Platters", price: 20, unit: "per platter / day", image: "https://placehold.co/500x400/2a2a2a/D4AF37?text=Serving+Platter" },
      { id: "cw3", name: "Drink Dispensers", price: 60, unit: "per dispenser / day", image: "https://placehold.co/500x400/1a1a1a/D4AF37?text=Drink+Dispenser" }
    ]
  },
  "decor": {
    label: "Décor & Backdrops",
    items: [
      { id: "d1", name: "Flower Wall Backdrop", price: 1400, unit: "per backdrop / day", image: "https://placehold.co/500x400/2a2a2a/D4AF37?text=Flower+Wall" },
      { id: "d2", name: "Wedding Arch", price: 850, unit: "per arch / day", image: "https://placehold.co/500x400/1a1a1a/D4AF37?text=Wedding+Arch" },
      { id: "d3", name: "Draping (per meter)", price: 35, unit: "per meter / day", image: "https://placehold.co/500x400/2a2a2a/D4AF37?text=Draping" }
    ]
  },
  "lighting": {
    label: "Lighting",
    items: [
      { id: "l1", name: "Fairy Light Canopy", price: 1100, unit: "per setup / day", image: "https://placehold.co/500x400/1a1a1a/D4AF37?text=Fairy+Lights" },
      { id: "l2", name: "Uplighters (set of 8)", price: 750, unit: "per set / day", image: "https://placehold.co/500x400/2a2a2a/D4AF37?text=Uplighters" },
      { id: "l3", name: "Crystal Chandelier", price: 1600, unit: "per unit / day", image: "https://placehold.co/500x400/1a1a1a/D4AF37?text=Chandelier" }
    ]
  },
  "linen": {
    label: "Linen",
    items: [
      { id: "ln1", name: "Tablecloth (Round)", price: 45, unit: "per cloth / day", image: "https://placehold.co/500x400/2a2a2a/D4AF37?text=Tablecloth" },
      { id: "ln2", name: "Chair Covers", price: 12, unit: "per cover / day", image: "https://placehold.co/500x400/1a1a1a/D4AF37?text=Chair+Cover" },
      { id: "ln3", name: "Table Runners", price: 18, unit: "per runner / day", image: "https://placehold.co/500x400/2a2a2a/D4AF37?text=Table+Runner" }
    ]
  },
  "staging": {
    label: "Staging & Dance Floors",
    items: [
      { id: "s1", name: "Portable Stage (2x1m panels)", price: 320, unit: "per panel / day", image: "https://placehold.co/500x400/1a1a1a/D4AF37?text=Stage+Panel" },
      { id: "s2", name: "Dance Floor (parquet)", price: 3800, unit: "per floor / day", image: "https://placehold.co/500x400/2a2a2a/D4AF37?text=Dance+Floor" }
    ]
  }
};
