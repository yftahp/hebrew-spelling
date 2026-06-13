import type { Slot } from "../data/shopItems";

interface CharacterProps {
  equipped: Partial<Record<Slot, string>>;
}

export default function Character({ equipped }: CharacterProps) {
  const e = (slot: Slot) => equipped[slot] ?? null;

  const house    = e("house");
  const vehicle  = e("vehicle");
  const head     = e("head");
  const shirt    = e("shirt");
  const outerwear = e("outerwear");
  const accessory = e("accessory");
  const pants    = e("pants");

  const showHoodie     = outerwear === "hoodie";
  const showWinterCoat = outerwear === "winter_coat";
  const showCape       = outerwear === "cape";
  const showArmor      = outerwear === "armor";

  // shirt colors
  const shirtColor: Record<string, string> = {
    tshirt: "#e05050", printed_shirt: "#e09030", sweater: "#5080c0",
    dress_shirt: "#f0f0ff", suit_jacket: "#303050", tuxedo: "#111"
  };
  const bodyFill = shirt ? (shirtColor[shirt] ?? "#f0a050") : "#f0a050";

  // pants colors
  const pantsColor: Record<string, string> = {
    shorts: "#6ab0e0", jeans: "#3a5a9a", chinos: "#c8a860", suit_pants: "#303050"
  };
  const legFill = pants ? (pantsColor[pants] ?? "#4060c0") : "#4060c0";

  return (
    <svg viewBox="0 0 220 270" width="220" height="270" xmlns="http://www.w3.org/2000/svg">

      {/* ── HOUSE ── */}
      {house === "tent" && (
        <g>
          <polygon points="10,220 60,140 110,220" fill="#e8c97a" stroke="#b8922a" strokeWidth="2" />
          <rect x="43" y="190" width="34" height="30" fill="#c4874a" />
        </g>
      )}
      {house === "house" && (
        <g>
          <rect x="0" y="170" width="110" height="60" fill="#f0e0c8" stroke="#b8922a" strokeWidth="2" rx="2" />
          <polygon points="-5,172 55,120 115,172" fill="#e05050" stroke="#aa2020" strokeWidth="2" />
          <rect x="38" y="195" width="24" height="35" fill="#7a5030" />
          <rect x="10" y="185" width="20" height="18" fill="#90c8f0" stroke="#5090c0" strokeWidth="1.5" rx="2" />
          <rect x="75" y="185" width="20" height="18" fill="#90c8f0" stroke="#5090c0" strokeWidth="1.5" rx="2" />
        </g>
      )}
      {house === "mansion" && (
        <g>
          <rect x="-5" y="160" width="130" height="70" fill="#f5f0e8" stroke="#c0a870" strokeWidth="2" rx="2" />
          <rect x="30" y="130" width="60" height="35" fill="#f5f0e8" stroke="#c0a870" strokeWidth="2" />
          <polygon points="25,132 60,100 95,132" fill="#6090d0" stroke="#3060a0" strokeWidth="2" />
          <rect x="44" y="190" width="28" height="40" fill="#7a5030" />
          <rect x="5" y="175" width="22" height="18" fill="#90c8f0" stroke="#5090c0" strokeWidth="1.5" rx="2" />
          <rect x="88" y="175" width="22" height="18" fill="#90c8f0" stroke="#5090c0" strokeWidth="1.5" rx="2" />
        </g>
      )}
      {house === "castle" && (
        <g>
          <rect x="-5" y="155" width="130" height="75" fill="#c8c0d8" stroke="#8878a8" strokeWidth="2" />
          {[0, 30, 60, 90].map((x) => (
            <rect key={x} x={x} y="135" width="22" height="25" fill="#c8c0d8" stroke="#8878a8" strokeWidth="2" />
          ))}
          {[0, 30, 60, 90].map((x) => (
            <g key={`m${x}`}>
              <rect x={x + 3} y="132" width="6" height="8" fill="#3a2858" />
              <rect x={x + 13} y="132" width="6" height="8" fill="#3a2858" />
            </g>
          ))}
          <rect x="44" y="190" width="28" height="40" fill="#3a2858" rx="14 14 0 0" />
          <rect x="5" y="170" width="22" height="18" fill="#b090e0" stroke="#8060c0" strokeWidth="1.5" rx="2" />
          <rect x="88" y="170" width="22" height="18" fill="#b090e0" stroke="#8060c0" strokeWidth="1.5" rx="2" />
          <circle cx="58" cy="179" r="6" fill="#ffd700" />
        </g>
      )}

      {/* ── CAPE / ARMOR (behind body) ── */}
      {showCape && (
        <path d="M75,145 Q55,180 60,230 Q90,215 90,230 Q120,215 120,230 Q125,180 105,145 Z"
          fill="#cc0000" stroke="#880000" strokeWidth="1.5" />
      )}
      {showArmor && (
        <path d="M72,145 Q50,175 55,235 Q90,218 90,235 Q110,218 145,235 Q150,175 128,145 Z"
          fill="#a0a8b0" stroke="#606870" strokeWidth="2" />
      )}

      {/* ── BODY (shirt) ── */}
      <rect x="75" y="145" width="50" height="55" fill={bodyFill} rx="8" />

      {/* arms */}
      {showHoodie || showWinterCoat || showArmor ? (
        <>
          <rect x="52" y="148" width="25" height="42" fill={showArmor ? "#a0a8b0" : showWinterCoat ? "#3a6a3a" : "#5080d0"} rx="7" />
          <rect x="103" y="148" width="25" height="42" fill={showArmor ? "#a0a8b0" : showWinterCoat ? "#3a6a3a" : "#5080d0"} rx="7" />
          {showHoodie && <path d="M75,145 Q100,160 125,145" fill="#4060b0" />}
          {showWinterCoat && <path d="M75,145 Q100,160 125,145" fill="#2a5a2a" />}
        </>
      ) : (
        <>
          <rect x="58" y="150" width="20" height="35" fill={bodyFill} rx="6" />
          <rect x="102" y="150" width="20" height="35" fill={bodyFill} rx="6" />
        </>
      )}

      {/* tuxedo lapels */}
      {shirt === "tuxedo" && (
        <>
          <polygon points="88,145 100,170 100,145" fill="white" />
          <polygon points="112,145 100,170 100,145" fill="white" />
          <rect x="97" y="158" width="6" height="6" rx="3" fill="#cc2020" />
        </>
      )}
      {/* suit jacket lapels */}
      {shirt === "suit_jacket" && (
        <>
          <polygon points="88,145 100,168 100,145" fill="#252545" />
          <polygon points="112,145 100,168 100,145" fill="#252545" />
        </>
      )}
      {/* dress shirt collar */}
      {shirt === "dress_shirt" && (
        <>
          <polygon points="88,145 96,158 100,145" fill="white" stroke="#ccc" strokeWidth="0.5" />
          <polygon points="112,145 104,158 100,145" fill="white" stroke="#ccc" strokeWidth="0.5" />
        </>
      )}

      {/* ── LEGS ── */}
      <rect x="82" y="198" width="18" height="42" fill={legFill} rx="6" />
      <rect x="100" y="198" width="18" height="42" fill={legFill} rx="6" />
      {pants === "shorts" && (
        <>
          <rect x="82" y="218" width="18" height="22" fill="#f5dfc0" rx="4" />
          <rect x="100" y="218" width="18" height="22" fill="#f5dfc0" rx="4" />
        </>
      )}
      {/* shoes */}
      <ellipse cx="91" cy="240" rx="13" ry="6" fill="#222" />
      <ellipse cx="109" cy="240" rx="13" ry="6" fill="#222" />

      {/* ── HEAD ── */}
      {/* face — fair skin */}
      <ellipse cx="100" cy="122" rx="30" ry="33" fill="#f5dfc0" />
      {/* ears */}
      <ellipse cx="70" cy="122" rx="7" ry="9" fill="#f5dfc0" />
      <ellipse cx="130" cy="122" rx="7" ry="9" fill="#f5dfc0" />
      {/* dark brown hair — back layer */}
      <ellipse cx="100" cy="95" rx="34" ry="22" fill="#2a1a0a" />
      {/* sides of hair */}
      <rect x="66" y="92" width="12" height="32" fill="#2a1a0a" rx="4" />
      <rect x="122" y="92" width="12" height="32" fill="#2a1a0a" rx="4" />
      {/* bangs across forehead */}
      <rect x="68" y="95" width="64" height="20" fill="#2a1a0a" rx="4" />
      <path d="M68,108 Q100,116 132,108" fill="#2a1a0a" />
      {/* eyes — brown */}
      <ellipse cx="88" cy="118" rx="7" ry="7.5" fill="white" />
      <ellipse cx="112" cy="118" rx="7" ry="7.5" fill="white" />
      <circle cx="89"  cy="119" r="4.5" fill="#4a2e10" />
      <circle cx="113" cy="119" r="4.5" fill="#4a2e10" />
      <circle cx="90"  cy="117" r="1.5" fill="white" />
      <circle cx="114" cy="117" r="1.5" fill="white" />
      {/* eyebrows — dark, straight */}
      <path d="M80,109 Q88,106 96,108" stroke="#2a1a0a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M104,108 Q112,106 120,109" stroke="#2a1a0a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* nose */}
      <path d="M98,126 Q96,132 100,133 Q104,132 102,126" stroke="#c8a080" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* mouth — neutral/slight */}
      <path d="M92,138 Q100,141 108,138" stroke="#b07850" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* base glasses — always on (like the boy) */}
      <rect x="79" y="112" width="18" height="13" rx="3" fill="none" stroke="#1a1a1a" strokeWidth="2.2" />
      <rect x="103" y="112" width="18" height="13" rx="3" fill="none" stroke="#1a1a1a" strokeWidth="2.2" />
      <line x1="97"  y1="118" x2="103" y2="118" stroke="#1a1a1a" strokeWidth="2" />
      <line x1="68"  y1="118" x2="79"  y2="118" stroke="#1a1a1a" strokeWidth="2" />
      <line x1="121" y1="118" x2="130" y2="118" stroke="#1a1a1a" strokeWidth="2" />

      {/* ── ACCESSORY (glasses upgrade — covers base glasses) ── */}
      {accessory === "sunglasses" && (
        <g>
          <rect x="78" y="111" width="20" height="14" rx="4" fill="#111" opacity="0.85" stroke="#111" strokeWidth="1.5" />
          <rect x="102" y="111" width="20" height="14" rx="4" fill="#111" opacity="0.85" stroke="#111" strokeWidth="1.5" />
          <line x1="98"  y1="118" x2="102" y2="118" stroke="#111" strokeWidth="2" />
          <line x1="68"  y1="118" x2="78"  y2="118" stroke="#111" strokeWidth="2" />
          <line x1="122" y1="118" x2="130" y2="118" stroke="#111" strokeWidth="2" />
        </g>
      )}
      {accessory === "cool_glasses" && (
        <g>
          <rect x="77" y="110" width="21" height="15" rx="7" fill="#ffcc00" opacity="0.9" stroke="#b8860b" strokeWidth="2" />
          <rect x="102" y="110" width="21" height="15" rx="7" fill="#ffcc00" opacity="0.9" stroke="#b8860b" strokeWidth="2" />
          <line x1="98"  y1="118" x2="102" y2="118" stroke="#b8860b" strokeWidth="2" />
          <line x1="68"  y1="118" x2="77"  y2="118" stroke="#b8860b" strokeWidth="2" />
          <line x1="123" y1="118" x2="130" y2="118" stroke="#b8860b" strokeWidth="2" />
        </g>
      )}
      {accessory === "vr_glasses" && (
        <g>
          <rect x="70" y="108" width="60" height="20" rx="5" fill="#222" stroke="#555" strokeWidth="1.5" />
          <rect x="73" y="111" width="24" height="13" rx="3" fill="#0af" opacity="0.6" />
          <rect x="103" y="111" width="24" height="13" rx="3" fill="#0af" opacity="0.6" />
          <line x1="68"  y1="118" x2="70"  y2="118" stroke="#444" strokeWidth="2" />
          <line x1="130" y1="118" x2="132" y2="118" stroke="#444" strokeWidth="2" />
        </g>
      )}

      {/* ── HEAD ITEM ── */}
      {head === "baseball_cap" && (
        <g>
          <ellipse cx="100" cy="92" rx="36" ry="14" fill="#e04040" />
          <rect x="68" y="82" width="64" height="16" fill="#e04040" rx="8" />
          <ellipse cx="72" cy="96" rx="18" ry="7" fill="#cc2020" />
        </g>
      )}
      {head === "winter_hat" && (
        <g>
          <rect x="70" y="80" width="60" height="30" fill="#e05050" rx="10" />
          <rect x="62" y="102" width="76" height="10" fill="#f0f0f0" rx="5" />
          <circle cx="100" cy="78" r="8" fill="#f0f0f0" />
        </g>
      )}
      {head === "top_hat" && (
        <g>
          <rect x="78" y="60" width="44" height="38" fill="#111" rx="3" />
          <rect x="60" y="94" width="80" height="8" fill="#111" rx="3" />
          <rect x="78" y="94" width="44" height="4" fill="#555" />
        </g>
      )}
      {head === "crown" && (
        <g>
          <rect x="72" y="90" width="56" height="18" fill="#ffd700" stroke="#cc9900" strokeWidth="1.5" />
          <polygon points="72,90 80,73 88,90" fill="#ffd700" stroke="#cc9900" strokeWidth="1.5" />
          <polygon points="92,90 100,70 108,90" fill="#ffd700" stroke="#cc9900" strokeWidth="1.5" />
          <polygon points="112,90 120,73 128,90" fill="#ffd700" stroke="#cc9900" strokeWidth="1.5" />
          <circle cx="80" cy="82" r="4" fill="#e04040" />
          <circle cx="100" cy="78" r="4" fill="#4040e0" />
          <circle cx="120" cy="82" r="4" fill="#e04040" />
        </g>
      )}

      {/* ── VEHICLE ── */}
      {vehicle === "bicycle" && (
        <g transform="translate(50, 210)">
          <circle cx="15" cy="20" r="14" fill="none" stroke="#555" strokeWidth="3" />
          <circle cx="55" cy="20" r="14" fill="none" stroke="#555" strokeWidth="3" />
          <line x1="15" y1="20" x2="35" y2="5" stroke="#555" strokeWidth="2.5" />
          <line x1="35" y1="5" x2="55" y2="20" stroke="#555" strokeWidth="2.5" />
          <line x1="35" y1="5" x2="35" y2="20" stroke="#555" strokeWidth="2.5" />
          <line x1="28" y1="5" x2="42" y2="5" stroke="#555" strokeWidth="2.5" />
        </g>
      )}
      {vehicle === "scooter" && (
        <g transform="translate(40, 214)">
          <circle cx="10" cy="22" r="10" fill="none" stroke="#444" strokeWidth="3" />
          <circle cx="60" cy="22" r="10" fill="none" stroke="#444" strokeWidth="3" />
          <rect x="10" y="12" width="50" height="6" fill="#e05050" rx="3" />
          <rect x="40" y="2" width="6" height="14" fill="#e05050" rx="2" />
          <line x1="43" y1="2" x2="33" y2="2" stroke="#444" strokeWidth="2.5" />
        </g>
      )}
      {vehicle === "car" && (
        <g transform="translate(15, 212)">
          <rect x="0" y="15" width="115" height="28" fill="#e04848" rx="5" />
          <rect x="15" y="5" width="80" height="22" fill="#e04848" rx="8" />
          <rect x="18" y="7" width="34" height="16" fill="#90c8f0" rx="4" />
          <rect x="57" y="7" width="34" height="16" fill="#90c8f0" rx="4" />
          <circle cx="22" cy="43" r="10" fill="#222" /><circle cx="22" cy="43" r="5" fill="#888" />
          <circle cx="92" cy="43" r="10" fill="#222" /><circle cx="92" cy="43" r="5" fill="#888" />
        </g>
      )}
      {vehicle === "sports_car" && (
        <g transform="translate(15, 216)">
          <rect x="0" y="18" width="115" height="22" fill="#cc2020" rx="4" />
          <path d="M10,18 Q30,4 70,4 Q95,4 110,18 Z" fill="#cc2020" />
          <path d="M15,6 Q35,6 50,16" fill="none" stroke="#90c8f0" strokeWidth="8" strokeLinecap="round" />
          <path d="M65,6 Q85,6 98,16" fill="none" stroke="#90c8f0" strokeWidth="8" strokeLinecap="round" />
          <circle cx="22" cy="40" r="9" fill="#222" /><circle cx="22" cy="40" r="4" fill="#aaa" />
          <circle cx="92" cy="40" r="9" fill="#222" /><circle cx="92" cy="40" r="4" fill="#aaa" />
          <rect x="0" y="28" width="8" height="5" fill="#ffee44" rx="1" />
          <rect x="107" y="28" width="8" height="5" fill="#ff4444" rx="1" />
        </g>
      )}
      {vehicle === "rocket" && (
        <g transform="translate(140, 95)">
          <ellipse cx="25" cy="50" rx="16" ry="50" fill="#e0e0f0" stroke="#a0a0d0" strokeWidth="2" />
          <ellipse cx="25" cy="10" rx="16" ry="20" fill="#e04040" />
          <rect x="8" y="75" width="8" height="20" fill="#e08030" transform="rotate(-20,12,85)" />
          <rect x="34" y="75" width="8" height="20" fill="#e08030" transform="rotate(20,38,85)" />
          <circle cx="25" cy="48" r="8" fill="#90c8f0" stroke="#5090c0" strokeWidth="1.5" />
          <ellipse cx="25" cy="98" rx="10" ry="6" fill="#ff8c00" opacity="0.8" />
          <ellipse cx="25" cy="104" rx="6" ry="4" fill="#ffdd00" opacity="0.7" />
        </g>
      )}

    </svg>
  );
}
