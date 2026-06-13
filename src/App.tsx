import { useState } from "react";
import GameBoard from "./components/GameBoard";
import Character from "./components/Character";
import Shop from "./components/Shop";
import { useScore } from "./hooks/useScore";
import { useInventory } from "./hooks/useInventory";
import type { Slot } from "./data/shopItems";

export default function App() {
  const [showShop, setShowShop] = useState(false);
  const { score, add, save, load, reset } = useScore();
  const { inventory, buy, equip, owns, isEquipped } = useInventory();

  const handleBuy = (id: string, cost: number) => {
    if (score < cost) return;
    add(-cost);
    buy(id);
  };

  return (
    <main className="app">
      <h1>איות עברית</h1>

      <div className="app-layout">
        <div className="main-panel">
          {showShop ? (
            <Shop
              score={score}
              owns={owns}
              isEquipped={isEquipped}
              onBuy={handleBuy}
              onEquip={equip}
            />
          ) : (
            <GameBoard score={score} onScore={add} onSave={save} onLoad={load} onReset={reset} />
          )}
        </div>

        <div className="character-panel">
          <Character equipped={inventory.equipped as Partial<Record<Slot, string>>} />
          <button className="shop-toggle-btn" onClick={() => setShowShop((s) => !s)}>
            {showShop ? "🎮 משחק" : "🛍 חנות"}
          </button>
        </div>
      </div>
    </main>
  );
}
