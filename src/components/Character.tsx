import type { Slot } from "../data/shopItems";

interface CharacterProps {
  equipped: Partial<Record<Slot, string>>;
}

export default function Character({ equipped }: CharacterProps) {
  const e = (slot: Slot) => equipped[slot] ?? null;

  const house      = e("house");
  const vehicle    = e("vehicle");
  const headItem   = e("head");
  const shirt      = e("shirt");
  const outerwear  = e("outerwear");
  const accessory  = e("accessory");
  const pants      = e("pants");

  const showHoodie     = outerwear === "hoodie";
  const showWinterCoat = outerwear === "winter_coat";
  const showCape       = outerwear === "cape";
  const showArmor      = outerwear === "armor";

  const shirtColors: Record<string, [string, string]> = {
    tshirt:        ["#4a9a5a", "#357545"],   // green like the boy
    printed_shirt: ["#e09030", "#b86c10"],
    sweater:       ["#5080c0", "#3560a0"],
    dress_shirt:   ["#eeeeff", "#ccccee"],
    suit_jacket:   ["#2e2e4e", "#1a1a3a"],
    tuxedo:        ["#111111", "#000000"],
  };
  const [bodyFill, bodyShade] = shirt
    ? (shirtColors[shirt] ?? ["#4a9a5a", "#357545"])
    : ["#4a9a5a", "#357545"];

  const pantsColors: Record<string, [string, string]> = {
    shorts:     ["#6ab0e0", "#4a90c0"],
    jeans:      ["#3a5a9a", "#283d70"],
    chinos:     ["#c8a860", "#a88840"],
    suit_pants: ["#2e2e4e", "#1a1a3a"],
  };
  const [legFill, legShade] = pants
    ? (pantsColors[pants] ?? ["#3a5a9a", "#283d70"])
    : ["#3a5a9a", "#283d70"];

  const skin  = "#f2d5aa";
  const skinS = "#d9b888";
  const hair  = "#1e1008";

  return (
    <svg viewBox="0 0 160 300" width="160" height="300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="faceG" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#fde8c0"/>
          <stop offset="100%" stopColor="#d9b888"/>
        </radialGradient>
        <radialGradient id="bodyG" cx="35%" cy="25%" r="70%">
          <stop offset="0%" stopColor={bodyFill}/>
          <stop offset="100%" stopColor={bodyShade}/>
        </radialGradient>
        <radialGradient id="legG" cx="35%" cy="20%" r="70%">
          <stop offset="0%" stopColor={legFill}/>
          <stop offset="100%" stopColor={legShade}/>
        </radialGradient>
      </defs>

      {/* ── HOUSE (background) ── */}
      {house === "tent" && (
        <g opacity="0.85">
          <polygon points="2,250 34,168 66,250" fill="#e8c97a" stroke="#b8922a" strokeWidth="1.5"/>
          <rect x="24" y="218" width="20" height="32" fill="#c4874a"/>
        </g>
      )}
      {house === "house" && (
        <g opacity="0.85">
          <rect x="-2" y="196" width="88" height="54" fill="#f0e0c8" stroke="#b8922a" strokeWidth="1.5" rx="2"/>
          <polygon points="-6,198 42,148 90,198" fill="#d94040" stroke="#a02020" strokeWidth="1.5"/>
          <rect x="30" y="216" width="18" height="34" fill="#7a5030" rx="1"/>
          <rect x="4"  y="208" width="15" height="13" fill="#b8e0f8" stroke="#5090c0" strokeWidth="1" rx="2"/>
          <rect x="66" y="208" width="15" height="13" fill="#b8e0f8" stroke="#5090c0" strokeWidth="1" rx="2"/>
        </g>
      )}
      {house === "mansion" && (
        <g opacity="0.85">
          <rect x="-6" y="182" width="104" height="68" fill="#f5f0e8" stroke="#c0a870" strokeWidth="1.5" rx="2"/>
          <rect x="22" y="154" width="48" height="32" fill="#f5f0e8" stroke="#c0a870" strokeWidth="1.5"/>
          <polygon points="16,156 46,124 76,156" fill="#5080c0" stroke="#3060a0" strokeWidth="1.5"/>
          <rect x="34" y="210" width="20" height="40" fill="#7a5030" rx="1"/>
          <rect x="0"  y="192" width="16" height="13" fill="#b8e0f8" stroke="#5090c0" strokeWidth="1" rx="2"/>
          <rect x="76" y="192" width="16" height="13" fill="#b8e0f8" stroke="#5090c0" strokeWidth="1" rx="2"/>
        </g>
      )}
      {house === "castle" && (
        <g opacity="0.85">
          <rect x="-6" y="172" width="104" height="78" fill="#c8c0d8" stroke="#8878a8" strokeWidth="1.5"/>
          {[-2,22,46,70].map(x=>(
            <g key={x}>
              <rect x={x} y="154" width="18" height="22" fill="#c8c0d8" stroke="#8878a8" strokeWidth="1.5"/>
              <rect x={x+2} y="151" width="4" height="6" fill="#3a2858"/>
              <rect x={x+10} y="151" width="4" height="6" fill="#3a2858"/>
            </g>
          ))}
          <rect x="34" y="214" width="20" height="36" fill="#3a2858" rx="10 10 0 0"/>
          <rect x="2"  y="184" width="16" height="13" fill="#c0a0f0" stroke="#8060c0" strokeWidth="1" rx="2"/>
          <rect x="74" y="184" width="16" height="13" fill="#c0a0f0" stroke="#8060c0" strokeWidth="1" rx="2"/>
          <circle cx="44" cy="196" r="5" fill="#ffd700"/>
        </g>
      )}

      {/* ── CAPE / ARMOR behind body ── */}
      {showCape && (
        <path d="M56,162 Q38,195 42,258 Q80,242 80,258 Q118,242 118,258 Q122,195 104,162 Z"
          fill="#cc0000" stroke="#880000" strokeWidth="1.5"/>
      )}
      {showArmor && (
        <path d="M52,162 Q34,196 38,264 Q80,246 80,264 Q122,246 122,264 Q126,196 108,162 Z"
          fill="#9098a8" stroke="#606870" strokeWidth="2"/>
      )}

      {/* ── NECK ── */}
      <rect x="73" y="152" width="14" height="16" fill={skinS} rx="4"/>

      {/* ── BODY — slim, child proportions ── */}
      {/* base torso */}
      <path d="M55,164 Q44,166 42,180 L46,224 Q80,232 114,224 L118,180 Q116,166 105,164 Q94,158 80,158 Q66,158 55,164 Z"
        fill="url(#bodyG)"/>

      {/* outerwear overlays */}
      {(showHoodie || showWinterCoat) && (
        <path d="M55,164 Q44,166 42,180 L46,224 Q80,232 114,224 L118,180 Q116,166 105,164 Q94,158 80,158 Q66,158 55,164 Z"
          fill={showHoodie ? "#5080d0" : "#3a6a3a"} opacity="0.93"/>
      )}
      {showHoodie && (
        <path d="M64,164 Q80,176 96,164 Q92,154 80,152 Q68,154 64,164 Z" fill="#3a5ab0"/>
      )}
      {showWinterCoat && (
        <>
          <path d="M64,164 Q80,176 96,164 Q92,154 80,152 Q68,154 64,164 Z" fill="#2a5a2a"/>
          <line x1="80" y1="178" x2="80" y2="224" stroke="#2a5a2a" strokeWidth="2.5"/>
          {[184,196,208,220].map(y => <circle key={y} cx="80" cy={y} r="2.5" fill="#c8a860"/>)}
        </>
      )}
      {showArmor && (
        <>
          <path d="M55,164 Q44,166 42,180 L46,224 Q80,232 114,224 L118,180 Q116,166 105,164 Q94,158 80,158 Q66,158 55,164 Z"
            fill="#9098a8" stroke="#606870" strokeWidth="1.5"/>
          <ellipse cx="80" cy="176" rx="10" ry="8" fill="#ffd700" stroke="#c8a820" strokeWidth="1"/>
          <path d="M46,192 Q80,198 114,192" stroke="#606870" strokeWidth="1.5" fill="none"/>
          <path d="M46,206 Q80,212 114,206" stroke="#606870" strokeWidth="1.5" fill="none"/>
        </>
      )}

      {/* shirt details */}
      {shirt === "tuxedo" && (
        <>
          <path d="M72,164 Q80,180 80,192 L76,164 Z" fill="white"/>
          <path d="M88,164 Q80,180 80,192 L84,164 Z" fill="white"/>
          <circle cx="80" cy="178" r="3" fill="#cc2020"/>
          <circle cx="80" cy="188" r="2.5" fill="#cc2020"/>
        </>
      )}
      {shirt === "suit_jacket" && (
        <>
          <path d="M70,164 Q80,178 80,190 L76,164 Z" fill="#1a1a3a"/>
          <path d="M90,164 Q80,178 80,190 L84,164 Z" fill="#1a1a3a"/>
        </>
      )}
      {shirt === "dress_shirt" && (
        <>
          <path d="M74,164 Q80,174 80,184 L77,164 Z" fill="white" opacity="0.8"/>
          <path d="M86,164 Q80,174 80,184 L83,164 Z" fill="white" opacity="0.8"/>
          {[172,180,188,196].map(y => <circle key={y} cx="80" cy={y} r="1.8" fill="#8888aa"/>)}
        </>
      )}
      {shirt === "sweater" && (
        <g opacity="0.45">
          {[170,178,186,194,202,210,218].map(y => (
            <path key={y} d={`M46,${y} Q80,${y+3} 114,${y}`} stroke={bodyShade} strokeWidth="1.5" fill="none"/>
          ))}
        </g>
      )}
      {shirt === "printed_shirt" && (
        <text x="80" y="202" textAnchor="middle" fontSize="22" opacity="0.4">🐉</text>
      )}

      {/* ── ARMS — slim ── */}
      {/* left arm */}
      <path d="M46,170 Q32,174 30,196 Q30,208 38,212 Q44,214 48,208 L52,180 Z"
        fill={showArmor ? "#9098a8" : showHoodie ? "#5080d0" : showWinterCoat ? "#3a6a3a" : bodyFill}
        stroke={showArmor ? "#606870" : "none"} strokeWidth="1.5"/>
      <ellipse cx="36" cy="214" rx="7" ry="5" fill={skin} transform="rotate(-15,36,214)"/>

      {/* right arm */}
      <path d="M114,170 Q128,174 130,196 Q130,208 122,212 Q116,214 112,208 L108,180 Z"
        fill={showArmor ? "#9098a8" : showHoodie ? "#5080d0" : showWinterCoat ? "#3a6a3a" : bodyFill}
        stroke={showArmor ? "#606870" : "none"} strokeWidth="1.5"/>
      <ellipse cx="124" cy="214" rx="7" ry="5" fill={skin} transform="rotate(15,124,214)"/>

      {/* ── LEGS — slim ── */}
      <path d="M60,222 Q56,225 54,246 L56,274 Q64,278 70,274 L72,250 L74,222 Z" fill="url(#legG)"/>
      <path d="M100,222 Q104,225 106,246 L104,274 Q96,278 90,274 L88,250 L86,222 Z" fill="url(#legG)"/>
      {pants === "shorts" && (
        <>
          <path d="M60,242 L60,274 Q64,278 70,274 L72,242 Z" fill={skin}/>
          <path d="M100,242 L104,274 Q96,278 90,274 L88,242 Z" fill={skin}/>
        </>
      )}
      {/* shoes */}
      <path d="M52,272 Q48,276 48,282 Q52,288 66,288 Q74,288 76,284 L72,274 Z" fill="#222"/>
      <path d="M108,272 Q112,276 112,282 Q108,288 94,288 Q86,288 84,284 L88,274 Z" fill="#222"/>
      <path d="M48,280 Q60,276 76,280" stroke="#444" strokeWidth="1" fill="none"/>
      <path d="M112,280 Q100,276 84,280" stroke="#444" strokeWidth="1" fill="none"/>

      {/* ── HEAD ── */}

      {/* ears */}
      <path d="M46,112 Q36,114 34,124 Q34,134 46,136 Q44,128 46,120 Z" fill={skinS}/>
      <path d="M114,112 Q124,114 126,124 Q126,134 114,136 Q116,128 114,120 Z" fill={skinS}/>

      {/* full head — skin colored oval */}
      <path d="M46,108 Q44,78 80,72 Q116,78 114,108 Q118,130 114,142 Q106,158 80,160 Q54,158 46,142 Q42,130 46,108 Z"
        fill="url(#faceG)"/>

      {/* hair cap — solid, covers top of head completely */}
      {!headItem && (
        <g>
          <path d="M46,108 Q44,78 80,72 Q116,78 114,108 Q112,86 80,82 Q48,86 46,108 Z" fill={hair}/>
          {/* bangs — solid shape coming down over forehead */}
          <path d="M48,108 Q54,122 66,116 Q73,126 80,118 Q87,126 94,116 Q106,122 112,108 Q100,96 80,92 Q60,96 48,108 Z" fill={hair}/>
          {/* side hair down the temples */}
          <path d="M46,108 Q38,112 38,128 Q42,136 50,132 Q46,122 48,108 Z" fill={hair}/>
          <path d="M114,108 Q122,112 122,128 Q118,136 110,132 Q114,122 112,108 Z" fill={hair}/>
          {/* shine streak */}
          <path d="M64,90 Q78,86 92,88" stroke="#4a3020" strokeWidth="1.5" fill="none" opacity="0.4" strokeLinecap="round"/>
        </g>
      )}

      {/* ── EYES ── */}
      <ellipse cx="68" cy="116" rx="10" ry="10" fill="white"/>
      <ellipse cx="92" cy="116" rx="10" ry="10" fill="white"/>
      {/* iris */}
      <circle cx="69"  cy="117" r="7" fill="#4a2e10"/>
      <circle cx="93"  cy="117" r="7" fill="#4a2e10"/>
      {/* pupil */}
      <circle cx="69"  cy="117" r="4" fill="#1a0a00"/>
      <circle cx="93"  cy="117" r="4" fill="#1a0a00"/>
      {/* shine */}
      <circle cx="72"  cy="113" r="2.5" fill="white"/>
      <circle cx="96"  cy="113" r="2.5" fill="white"/>
      <circle cx="67"  cy="120" r="1"   fill="white" opacity="0.5"/>
      <circle cx="91"  cy="120" r="1"   fill="white" opacity="0.5"/>
      {/* eyelids */}
      <path d="M58,112 Q68,106 78,112" stroke="#2a1a0a" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M82,112 Q92,106 102,112" stroke="#2a1a0a" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* eyebrows — straight, dark */}
      <path d="M56,106 Q68,101 78,104" stroke={hair} strokeWidth="2.8" fill="none" strokeLinecap="round"/>
      <path d="M82,104 Q92,101 104,106" stroke={hair} strokeWidth="2.8" fill="none" strokeLinecap="round"/>

      {/* nose — small, child-like */}
      <path d="M77,128 Q75,135 80,137 Q85,135 83,128" stroke={skinS} strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <circle cx="76" cy="136" r="2.2" fill={skinS} opacity="0.35"/>
      <circle cx="84" cy="136" r="2.2" fill={skinS} opacity="0.35"/>

      {/* mouth — neutral */}
      <path d="M70,145 Q80,149 90,145" stroke="#b07850" strokeWidth="2" fill="none" strokeLinecap="round"/>

      {/* ── BASE GLASSES (always shown unless accessory replaces) ── */}
      {!accessory && (
        <g>
          <rect x="55" y="112" width="22" height="14" rx="4" fill="none" stroke="#111" strokeWidth="2.2"/>
          <rect x="83" y="112" width="22" height="14" rx="4" fill="none" stroke="#111" strokeWidth="2.2"/>
          <line x1="77"  y1="119" x2="83"  y2="119" stroke="#111" strokeWidth="2"/>
          <line x1="36"  y1="119" x2="55"  y2="119" stroke="#111" strokeWidth="1.8"/>
          <line x1="105" y1="119" x2="124" y2="119" stroke="#111" strokeWidth="1.8"/>
        </g>
      )}

      {/* ── ACCESSORY GLASSES ── */}
      {accessory === "sunglasses" && (
        <g>
          <rect x="54" y="111" width="24" height="15" rx="4" fill="#111" stroke="#111" strokeWidth="1.5"/>
          <rect x="82" y="111" width="24" height="15" rx="4" fill="#111" stroke="#111" strokeWidth="1.5"/>
          <rect x="54" y="111" width="24" height="15" rx="4" fill="#224" opacity="0.5"/>
          <rect x="82" y="111" width="24" height="15" rx="4" fill="#224" opacity="0.5"/>
          <line x1="78"  y1="119" x2="82"  y2="119" stroke="#111" strokeWidth="2"/>
          <line x1="36"  y1="119" x2="54"  y2="119" stroke="#111" strokeWidth="1.8"/>
          <line x1="106" y1="119" x2="124" y2="119" stroke="#111" strokeWidth="1.8"/>
        </g>
      )}
      {accessory === "cool_glasses" && (
        <g>
          <rect x="53" y="110" width="26" height="17" rx="9" fill="#ffcc00" opacity="0.9" stroke="#b8860b" strokeWidth="2"/>
          <rect x="81" y="110" width="26" height="17" rx="9" fill="#ffcc00" opacity="0.9" stroke="#b8860b" strokeWidth="2"/>
          <line x1="79"  y1="119" x2="81"  y2="119" stroke="#b8860b" strokeWidth="2"/>
          <line x1="36"  y1="119" x2="53"  y2="119" stroke="#b8860b" strokeWidth="1.8"/>
          <line x1="107" y1="119" x2="124" y2="119" stroke="#b8860b" strokeWidth="1.8"/>
        </g>
      )}
      {accessory === "vr_glasses" && (
        <g>
          <rect x="46" y="107" width="68" height="22" rx="6" fill="#222" stroke="#555" strokeWidth="1.5"/>
          <rect x="49" y="110" width="28" height="15" rx="3" fill="#0af" opacity="0.65"/>
          <rect x="83" y="110" width="28" height="15" rx="3" fill="#0af" opacity="0.65"/>
          <line x1="36"  y1="118" x2="46"  y2="118" stroke="#555" strokeWidth="2"/>
          <line x1="114" y1="118" x2="124" y2="118" stroke="#555" strokeWidth="2"/>
        </g>
      )}

      {/* ── HEAD ITEMS ── */}
      {headItem === "baseball_cap" && (
        <g>
          <path d="M46,108 Q46,80 80,74 Q114,80 114,108 Q100,98 80,96 Q60,98 46,108 Z" fill="#e04040"/>
          <path d="M46,108 Q62,102 80,100 Q98,102 114,108 L112,114 Q80,108 48,114 Z" fill="#c02020"/>
          <path d="M38,110 Q46,106 46,116 Q42,120 38,116 Z" fill="#e04040"/>
          <ellipse cx="80" cy="84" rx="8" ry="5" fill="#c02020"/>
        </g>
      )}
      {headItem === "winter_hat" && (
        <g>
          <path d="M46,110 Q46,80 80,72 Q114,80 114,110 Q100,100 80,98 Q60,100 46,110 Z" fill="#e05050"/>
          <rect x="40" y="106" width="80" height="11" fill="#f5f5f5" rx="5"/>
          <circle cx="80" cy="72" r="11" fill="#f5f5f5"/>
          <circle cx="80" cy="72" r="7"  fill="#e8e8e8"/>
        </g>
      )}
      {headItem === "top_hat" && (
        <g>
          <rect x="56" y="44" width="48" height="44" fill="#111" rx="3"/>
          <rect x="40" y="84" width="80" height="8"  fill="#111" rx="3"/>
          <rect x="56" y="84" width="48" height="4"  fill="#333"/>
          <rect x="56" y="68" width="48" height="6"  fill="#555"/>
        </g>
      )}
      {headItem === "crown" && (
        <g>
          <path d="M46,106 L56,80 L70,98 L80,68 L90,98 L104,80 L114,106 Z" fill="#ffd700" stroke="#cc9900" strokeWidth="1.5"/>
          <rect x="46" y="102" width="68" height="14" fill="#ffd700" stroke="#cc9900" strokeWidth="1.5" rx="2"/>
          <circle cx="56" cy="88" r="5" fill="#e04040"/>
          <circle cx="80" cy="78" r="5" fill="#4040e0"/>
          <circle cx="104" cy="88" r="5" fill="#40c040"/>
          <rect x="46" y="102" width="68" height="5" fill="#f0c000" opacity="0.4"/>
        </g>
      )}

      {/* ── VEHICLE ── */}
      {vehicle === "bicycle" && (
        <g transform="translate(20,252)">
          <circle cx="16" cy="22" r="16" fill="none" stroke="#666" strokeWidth="2.5"/>
          <circle cx="16" cy="22" r="4"  fill="#888"/>
          <circle cx="58" cy="22" r="16" fill="none" stroke="#666" strokeWidth="2.5"/>
          <circle cx="58" cy="22" r="4"  fill="#888"/>
          <line x1="16" y1="22" x2="37" y2="6"  stroke="#555" strokeWidth="2"/>
          <line x1="37" y1="6"  x2="58" y2="22" stroke="#555" strokeWidth="2"/>
          <line x1="37" y1="6"  x2="37" y2="22" stroke="#555" strokeWidth="2"/>
          <line x1="30" y1="6"  x2="44" y2="6"  stroke="#555" strokeWidth="2.5"/>
        </g>
      )}
      {vehicle === "scooter" && (
        <g transform="translate(14,260)">
          <circle cx="12" cy="22" r="12" fill="none" stroke="#555" strokeWidth="2.5"/>
          <circle cx="62" cy="22" r="12" fill="none" stroke="#555" strokeWidth="2.5"/>
          <rect x="12" y="10" width="50" height="7" fill="#e05050" rx="3"/>
          <rect x="40" y="0"  width="7"  height="14" fill="#e05050" rx="3"/>
          <path d="M43,0 L32,0" stroke="#555" strokeWidth="2.5" strokeLinecap="round"/>
        </g>
      )}
      {vehicle === "car" && (
        <g transform="translate(-4,258)">
          <rect x="0"  y="18" width="118" height="24" fill="#e04848" rx="5"/>
          <path d="M8,18 Q18,4 46,2 Q74,2 98,4 Q110,8 118,18 Z" fill="#e04848"/>
          <path d="M12,6  Q28,4 52,16" fill="none" stroke="#b8dff5" strokeWidth="7" strokeLinecap="round" opacity="0.9"/>
          <path d="M60,4  Q80,2 104,14" fill="none" stroke="#b8dff5" strokeWidth="7" strokeLinecap="round" opacity="0.9"/>
          <circle cx="22"  cy="42" r="11" fill="#222"/>
          <circle cx="22"  cy="42" r="6"  fill="#555"/>
          <circle cx="22"  cy="42" r="2"  fill="#888"/>
          <circle cx="96"  cy="42" r="11" fill="#222"/>
          <circle cx="96"  cy="42" r="6"  fill="#555"/>
          <circle cx="96"  cy="42" r="2"  fill="#888"/>
          <rect x="0"  y="24" width="7" height="5" fill="#ffee44" rx="1"/>
          <rect x="111" y="24" width="7" height="5" fill="#ff5555" rx="1"/>
        </g>
      )}
      {vehicle === "sports_car" && (
        <g transform="translate(-4,264)">
          <rect x="0" y="20" width="118" height="18" fill="#cc1818" rx="4"/>
          <path d="M2,20 Q12,2 36,0 Q62,0 82,2 Q104,4 116,20 Z" fill="#cc1818"/>
          <path d="M8,4  Q24,2 44,14" fill="none" stroke="#b8dff5" strokeWidth="7" strokeLinecap="round" opacity="0.9"/>
          <path d="M54,2  Q74,0 104,14" fill="none" stroke="#b8dff5" strokeWidth="7" strokeLinecap="round" opacity="0.9"/>
          <circle cx="20"  cy="38" r="10" fill="#1a1a1a"/>
          <circle cx="20"  cy="38" r="5"  fill="#444"/>
          <circle cx="20"  cy="38" r="2"  fill="#888"/>
          <circle cx="98"  cy="38" r="10" fill="#1a1a1a"/>
          <circle cx="98"  cy="38" r="5"  fill="#444"/>
          <circle cx="98"  cy="38" r="2"  fill="#888"/>
          <rect x="0"   y="24" width="7" height="5" fill="#ffee44" rx="1"/>
          <rect x="111" y="24" width="7" height="5" fill="#ff5555" rx="1"/>
        </g>
      )}
      {vehicle === "rocket" && (
        <g transform="translate(116,90)">
          <path d="M18,86 Q6,78 6,48 Q6,14 18,2 Q22,0 26,0 Q30,0 34,2 Q46,14 46,48 Q46,78 34,86 Z"
            fill="#dde0f0" stroke="#a0a0c8" strokeWidth="1.5"/>
          <path d="M18,2 Q22,0 26,0 Q30,0 34,2 Q40,14 40,28 Q32,24 26,24 Q20,24 12,28 Q12,14 18,2 Z"
            fill="#e04040"/>
          <path d="M6,58 Q0,66 2,76 L8,72 Z"  fill="#e08030"/>
          <path d="M46,58 Q52,66 50,76 L44,72 Z" fill="#e08030"/>
          <circle cx="26" cy="44" r="9"  fill="#b8dff5" stroke="#70a0c8" strokeWidth="1.5"/>
          <circle cx="26" cy="44" r="5"  fill="#80c0f0"/>
          <ellipse cx="26" cy="88" rx="9"  ry="5" fill="#ff8800" opacity="0.85"/>
          <ellipse cx="26" cy="94" rx="5"  ry="3" fill="#ffdd00" opacity="0.75"/>
        </g>
      )}
    </svg>
  );
}
