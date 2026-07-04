import { useState } from "react";
import { shopItems, SLOT_LABELS, type Slot, type SlotCategory } from "../data/shopItems";
import ItemPreview from "./ItemPreview";

const CATEGORY_LABELS: Record<SlotCategory, string> = {
  clothes:  "👕 בגדים",
  vehicles: "🚗 כלי תחבורה",
  houses:   "🏠 בתים",
};

interface ShopProps {
  score: number;
  owns: (id: string) => boolean;
  isEquipped: (slot: Slot, id: string) => boolean;
  onBuy: (id: string, cost: number) => void;
  onEquip: (slot: Slot, id: string) => void;
}

export default function Shop({ score, owns, isEquipped, onBuy, onEquip }: ShopProps) {
  const [activeTab, setActiveTab] = useState<SlotCategory>("clothes");

  // group items by slot, in original order
  const slots = Array.from(
    new Set(shopItems.filter((i) => i.category === activeTab).map((i) => i.slot))
  ) as Slot[];

  return (
    <div className="shop">
      <div className="shop-balance">💰 יתרה: <span className="shop-balance-value">{score.toLocaleString()}</span> נקודות</div>
      <div className="shop-tabs">
        {(Object.keys(CATEGORY_LABELS) as SlotCategory[]).map((cat) => (
          <button
            key={cat}
            className={`shop-tab ${activeTab === cat ? "active" : ""}`}
            onClick={() => setActiveTab(cat)}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      <div className="shop-slots">
        {slots.map((slot) => {
          const items = shopItems.filter((i) => i.slot === slot);
          return (
            <div key={slot} className="slot-row">
              <div className="slot-label">{SLOT_LABELS[slot]}</div>
              <div className="slot-items">
                {items.map((item, idx) => {
                  const owned = owns(item.id);
                  const equipped = isEquipped(slot, item.id);
                  const canAfford = score >= item.cost;
                  const prevOwned = idx === 0 || owns(items[idx - 1].id);

                  return (
                    <div key={item.id} className={`shop-item ${equipped ? "equipped" : ""} ${!prevOwned && !owned ? "locked" : ""}`}>
                      <ItemPreview id={item.id} />
                      <div className="item-name">{item.name}</div>
                      <div className="item-cost">💰 {item.cost.toLocaleString()}</div>
                      {!owned ? (
                        <button
                          className="item-btn buy-btn"
                          disabled={!canAfford || !prevOwned}
                          onClick={() => onBuy(item.id, item.cost)}
                          title={!prevOwned ? "יש לרכוש את הפריט הקודם תחילה" : ""}
                        >
                          {!prevOwned ? "🔒" : "קנה"}
                        </button>
                      ) : (
                        <button
                          className={`item-btn equip-btn ${equipped ? "unequip" : ""}`}
                          onClick={() => onEquip(slot, item.id)}
                        >
                          {equipped ? "הסר" : "לבש"}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
