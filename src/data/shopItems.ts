export type Slot =
  | "shirt"
  | "head"
  | "outerwear"
  | "pants"
  | "accessory"
  | "vehicle"
  | "house";

export type SlotCategory = "clothes" | "vehicles" | "houses";

export interface ShopItem {
  id: string;
  name: string;
  slot: Slot;
  category: SlotCategory;
  cost: number;
}

export const SLOT_LABELS: Record<Slot, string> = {
  shirt:     "חולצה",
  head:      "ראש",
  outerwear: "עליונית",
  pants:     "מכנסיים",
  accessory: "אביזרים",
  vehicle:   "רכב",
  house:     "בית",
};

export const SLOT_CATEGORY: Record<Slot, SlotCategory> = {
  shirt:     "clothes",
  head:      "clothes",
  outerwear: "clothes",
  pants:     "clothes",
  accessory: "clothes",
  vehicle:   "vehicles",
  house:     "houses",
};

export const shopItems: ShopItem[] = [
  // ── Shirt ──
  { id: "tshirt",       name: "חולצת טי",        slot: "shirt",     category: "clothes",  cost: 50    },
  { id: "printed_shirt",name: "חולצה עם ציור",    slot: "shirt",     category: "clothes",  cost: 150   },
  { id: "sweater",      name: "סריג",             slot: "shirt",     category: "clothes",  cost: 350   },
  { id: "dress_shirt",  name: "חולצת כפתורים",    slot: "shirt",     category: "clothes",  cost: 700   },
  { id: "suit_jacket",  name: "חליפה",            slot: "shirt",     category: "clothes",  cost: 1500  },
  { id: "tuxedo",       name: "טוקסידו",          slot: "shirt",     category: "clothes",  cost: 3000  },

  // ── Head ──
  { id: "baseball_cap", name: "כובע בייסבול",     slot: "head",      category: "clothes",  cost: 80    },
  { id: "winter_hat",   name: "כובע חורף",        slot: "head",      category: "clothes",  cost: 200   },
  { id: "top_hat",      name: "כובע גבוה",        slot: "head",      category: "clothes",  cost: 500   },
  { id: "crown",        name: "כתר",              slot: "head",      category: "clothes",  cost: 2000  },

  // ── Accessory ──
  { id: "sunglasses",   name: "משקפי שמש",        slot: "accessory", category: "clothes",  cost: 100   },
  { id: "cool_glasses", name: "משקפיים מגניבות",  slot: "accessory", category: "clothes",  cost: 300   },
  { id: "vr_glasses",   name: "משקפי VR",         slot: "accessory", category: "clothes",  cost: 900   },

  // ── Outerwear ──
  { id: "hoodie",       name: "הודי",             slot: "outerwear", category: "clothes",  cost: 200   },
  { id: "winter_coat",  name: "מעיל חורף",        slot: "outerwear", category: "clothes",  cost: 450   },
  { id: "cape",         name: "גלימה",            slot: "outerwear", category: "clothes",  cost: 800   },
  { id: "armor",        name: "שריון",            slot: "outerwear", category: "clothes",  cost: 2500  },

  // ── Pants ──
  { id: "shorts",       name: "מכנסיים קצרים",    slot: "pants",     category: "clothes",  cost: 60    },
  { id: "jeans",        name: "ג׳ינס",            slot: "pants",     category: "clothes",  cost: 180   },
  { id: "chinos",       name: "מכנסי חאקי",       slot: "pants",     category: "clothes",  cost: 400   },
  { id: "suit_pants",   name: "מכנסי חליפה",      slot: "pants",     category: "clothes",  cost: 900   },

  // ── Vehicle ──
  { id: "bicycle",      name: "אופניים",          slot: "vehicle",   category: "vehicles", cost: 300   },
  { id: "scooter",      name: "קורקינט",          slot: "vehicle",   category: "vehicles", cost: 600   },
  { id: "car",          name: "מכונית",           slot: "vehicle",   category: "vehicles", cost: 1200  },
  { id: "sports_car",   name: "מכונית ספורט",     slot: "vehicle",   category: "vehicles", cost: 3000  },
  { id: "rocket",       name: "רקטה",             slot: "vehicle",   category: "vehicles", cost: 6000  },

  // ── House ──
  { id: "tent",         name: "אוהל",             slot: "house",     category: "houses",   cost: 1000  },
  { id: "house",        name: "בית",              slot: "house",     category: "houses",   cost: 4000  },
  { id: "mansion",      name: "וילה",             slot: "house",     category: "houses",   cost: 10000 },
  { id: "castle",       name: "טירה",             slot: "house",     category: "houses",   cost: 25000 },
];
