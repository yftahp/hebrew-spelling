import { useState } from "react";
import type { Slot } from "../data/shopItems";

interface Inventory {
  owned: string[];
  equipped: Partial<Record<Slot, string>>; // one item per slot
}

const STORAGE_KEY = "hebrew-spelling-inventory";
const defaultInventory: Inventory = { owned: [], equipped: {} };

function loadFromStorage(): Inventory {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultInventory;
    const parsed = JSON.parse(raw);
    // migrate old array-based equipped format
    if (Array.isArray(parsed.equipped)) {
      parsed.equipped = {};
    }
    return parsed;
  } catch {
    return defaultInventory;
  }
}

function saveToStorage(inv: Inventory) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(inv));
}

export function useInventory() {
  const [inventory, setInventory] = useState<Inventory>(loadFromStorage);

  const buy = (itemId: string) => {
    setInventory((prev) => {
      if (prev.owned.includes(itemId)) return prev;
      const next = { ...prev, owned: [...prev.owned, itemId] };
      saveToStorage(next);
      return next;
    });
  };

  const equip = (slot: Slot, itemId: string) => {
    setInventory((prev) => {
      const alreadyOn = prev.equipped[slot] === itemId;
      const nextEquipped = { ...prev.equipped };
      if (alreadyOn) {
        delete nextEquipped[slot];
      } else {
        nextEquipped[slot] = itemId;
      }
      const next = { ...prev, equipped: nextEquipped };
      saveToStorage(next);
      return next;
    });
  };

  const owns = (itemId: string) => inventory.owned.includes(itemId);
  const isEquipped = (slot: Slot, itemId: string) => inventory.equipped[slot] === itemId;

  return { inventory, buy, equip, owns, isEquipped };
}
