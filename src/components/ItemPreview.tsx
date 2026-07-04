interface Props { id: string }

export default function ItemPreview({ id }: Props) {
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={`g_${id}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="white" stopOpacity="0.25"/>
          <stop offset="100%" stopColor="black" stopOpacity="0.1"/>
        </radialGradient>
      </defs>

      {/* ── SHIRTS ── */}
      {id === "tshirt" && (
        <g>
          <path d="M16,14 Q8,18 6,26 L12,28 L14,20 L14,52 L50,52 L50,20 L52,28 L58,26 Q56,18 48,14 Q42,10 32,10 Q22,10 16,14 Z" fill="#e05050"/>
          <path d="M16,14 Q22,10 32,10 Q42,10 48,14 Q42,8 32,8 Q22,8 16,14 Z" fill="#c03030"/>
          <path d="M14,52 L50,52 L50,48 L14,48 Z" fill="#c03030" opacity="0.3"/>
        </g>
      )}
      {id === "printed_shirt" && (
        <g>
          <path d="M16,14 Q8,18 6,26 L12,28 L14,20 L14,52 L50,52 L50,20 L52,28 L58,26 Q56,18 48,14 Q42,10 32,10 Q22,10 16,14 Z" fill="#e09030"/>
          <text x="32" y="40" textAnchor="middle" fontSize="20" opacity="0.5">🐉</text>
          <path d="M16,14 Q22,10 32,10 Q42,10 48,14" fill="none" stroke="#c07010" strokeWidth="2"/>
        </g>
      )}
      {id === "sweater" && (
        <g>
          <path d="M16,14 Q8,18 6,26 L12,28 L14,20 L14,52 L50,52 L50,20 L52,28 L58,26 Q56,18 48,14 Q42,10 32,10 Q22,10 16,14 Z" fill="#5080c0"/>
          <path d="M16,14 Q22,18 32,18 Q42,18 48,14" fill="none" stroke="#3060a0" strokeWidth="3" strokeLinecap="round"/>
          {[24,30,36,42,48].map(y=><path key={y} d={`M14,${y} Q32,${y+3} 50,${y}`} stroke="#3060a0" strokeWidth="1.5" fill="none" opacity="0.5"/>)}
        </g>
      )}
      {id === "dress_shirt" && (
        <g>
          <path d="M16,14 Q8,18 6,26 L12,28 L14,20 L14,52 L50,52 L50,20 L52,28 L58,26 Q56,18 48,14 Q42,10 32,10 Q22,10 16,14 Z" fill="#eeeeff" stroke="#ccccdd" strokeWidth="0.5"/>
          <path d="M24,14 Q32,26 32,34 L30,14 Z" fill="#ddddf0"/>
          <path d="M40,14 Q32,26 32,34 L34,14 Z" fill="#ddddf0"/>
          {[28,34,40,46].map(y=><circle key={y} cx="32" cy={y} r="1.8" fill="#8888aa"/>)}
        </g>
      )}
      {id === "suit_jacket" && (
        <g>
          <path d="M16,14 Q8,18 6,26 L12,28 L14,20 L14,52 L50,52 L50,20 L52,28 L58,26 Q56,18 48,14 Q42,10 32,10 Q22,10 16,14 Z" fill="#2e2e4e"/>
          <path d="M22,14 Q32,28 32,36 L28,14 Z" fill="#1e1e3e"/>
          <path d="M42,14 Q32,28 32,36 L36,14 Z" fill="#1e1e3e"/>
          <rect x="29" y="20" width="6" height="10" fill="#f0f0ff" rx="1"/>
          <circle cx="20" cy="32" r="2" fill="#888"/>
        </g>
      )}
      {id === "tuxedo" && (
        <g>
          <path d="M16,14 Q8,18 6,26 L12,28 L14,20 L14,52 L50,52 L50,20 L52,28 L58,26 Q56,18 48,14 Q42,10 32,10 Q22,10 16,14 Z" fill="#111"/>
          <path d="M22,14 Q32,28 32,36 L28,14 Z" fill="white"/>
          <path d="M42,14 Q32,28 32,36 L36,14 Z" fill="white"/>
          <circle cx="32" cy="30" r="3" fill="#cc2020"/>
          <circle cx="32" cy="39" r="2.5" fill="#cc2020"/>
        </g>
      )}

      {/* ── HEAD ── */}
      {id === "baseball_cap" && (
        <g>
          <path d="M10,36 Q10,16 32,12 Q54,16 54,36 Q42,28 32,26 Q22,28 10,36 Z" fill="#e04040"/>
          <path d="M10,36 Q22,32 32,30 Q42,32 54,36 L52,40 Q32,36 12,40 Z" fill="#c02020"/>
          <path d="M6,38 Q10,34 10,42 Q8,46 6,42 Z" fill="#e04040"/>
          <ellipse cx="32" cy="24" rx="7" ry="5" fill="#c02020"/>
        </g>
      )}
      {id === "winter_hat" && (
        <g>
          <path d="M10,38 Q10,18 32,12 Q54,18 54,38 Q42,30 32,28 Q22,30 10,38 Z" fill="#e05050"/>
          <rect x="8" y="35" width="48" height="10" fill="#f5f5f5" rx="5"/>
          <circle cx="32" cy="12" r="10" fill="#f5f5f5"/>
          <circle cx="32" cy="12" r="6"  fill="#e8e8e8"/>
        </g>
      )}
      {id === "top_hat" && (
        <g>
          <rect x="18" y="10" width="28" height="36" fill="#111" rx="2"/>
          <rect x="8"  y="44" width="48" height="7"  fill="#111" rx="3"/>
          <rect x="18" y="44" width="28" height="3"  fill="#444"/>
          <rect x="18" y="30" width="28" height="5"  fill="#555"/>
          <rect x="18" y="12" width="28" height="3"  fill="#333" opacity="0.6"/>
        </g>
      )}
      {id === "crown" && (
        <g>
          <path d="M8,48 L14,22 L26,38 L32,14 L38,38 L50,22 L56,48 Z" fill="#ffd700" stroke="#cc9900" strokeWidth="1.5"/>
          <rect x="8" y="44" width="48" height="12" fill="#ffd700" stroke="#cc9900" strokeWidth="1.5" rx="2"/>
          <circle cx="14" cy="30" r="4" fill="#e04040"/>
          <circle cx="32" cy="22" r="4" fill="#4040e0"/>
          <circle cx="50" cy="30" r="4" fill="#40c040"/>
          <rect x="8" y="44" width="48" height="4" fill="#f0c000" opacity="0.4"/>
        </g>
      )}

      {/* ── ACCESSORIES ── */}
      {id === "sunglasses" && (
        <g>
          <rect x="4"  y="22" width="24" height="16" rx="5" fill="#111" stroke="#333" strokeWidth="1.5"/>
          <rect x="36" y="22" width="24" height="16" rx="5" fill="#111" stroke="#333" strokeWidth="1.5"/>
          <line x1="28" y1="30" x2="36" y2="30" stroke="#333" strokeWidth="2"/>
          <line x1="1"  y1="30" x2="4"  y2="30" stroke="#333" strokeWidth="2"/>
          <line x1="60" y1="30" x2="63" y2="30" stroke="#333" strokeWidth="2"/>
          <rect x="4"  y="22" width="24" height="16" rx="5" fill="#224" opacity="0.6"/>
          <rect x="36" y="22" width="24" height="16" rx="5" fill="#224" opacity="0.6"/>
          <path d="M6,26 Q16,24 26,26" stroke="white" strokeWidth="1" fill="none" opacity="0.3"/>
          <path d="M38,26 Q48,24 58,26" stroke="white" strokeWidth="1" fill="none" opacity="0.3"/>
        </g>
      )}
      {id === "cool_glasses" && (
        <g>
          <rect x="3"  y="20" width="26" height="18" rx="9" fill="#ffcc00" opacity="0.9" stroke="#b8860b" strokeWidth="2"/>
          <rect x="35" y="20" width="26" height="18" rx="9" fill="#ffcc00" opacity="0.9" stroke="#b8860b" strokeWidth="2"/>
          <line x1="29" y1="29" x2="35" y2="29" stroke="#b8860b" strokeWidth="2"/>
          <line x1="0"  y1="29" x2="3"  y2="29" stroke="#b8860b" strokeWidth="2"/>
          <line x1="61" y1="29" x2="64" y2="29" stroke="#b8860b" strokeWidth="2"/>
          <path d="M5,24 Q16,22 27,24" stroke="white" strokeWidth="1.2" fill="none" opacity="0.5"/>
          <path d="M37,24 Q48,22 59,24" stroke="white" strokeWidth="1.2" fill="none" opacity="0.5"/>
        </g>
      )}
      {id === "vr_glasses" && (
        <g>
          <rect x="2"  y="18" width="60" height="26" rx="7" fill="#222" stroke="#555" strokeWidth="1.5"/>
          <rect x="5"  y="21" width="26" height="18" rx="4" fill="#0af" opacity="0.7"/>
          <rect x="33" y="21" width="26" height="18" rx="4" fill="#0af" opacity="0.7"/>
          <line x1="0"  y1="31" x2="2"  y2="31" stroke="#555" strokeWidth="2.5"/>
          <line x1="62" y1="31" x2="64" y2="31" stroke="#555" strokeWidth="2.5"/>
          <rect x="2" y="18" width="60" height="5"  rx="4" fill="white" opacity="0.08"/>
          <path d="M7,25 Q18,23 29,25" stroke="white" strokeWidth="1" fill="none" opacity="0.3"/>
          <path d="M35,25 Q46,23 57,25" stroke="white" strokeWidth="1" fill="none" opacity="0.3"/>
        </g>
      )}

      {/* ── OUTERWEAR ── */}
      {id === "hoodie" && (
        <g>
          <path d="M14,14 Q4,18 2,28 L8,30 L10,22 L10,56 L54,56 L54,22 L56,30 L62,28 Q60,18 50,14 Q44,10 32,10 Q20,10 14,14 Z" fill="#5080d0"/>
          <path d="M14,14 Q20,18 32,18 Q44,18 50,14 Q44,8 32,8 Q20,8 14,14 Z" fill="#4060b0"/>
          <path d="M20,14 Q32,22 44,14 Q40,10 32,8 Q24,10 20,14 Z" fill="#3a58a8"/>
          <rect x="26" y="14" width="12" height="16" fill="#3a58a8" rx="3"/>
        </g>
      )}
      {id === "winter_coat" && (
        <g>
          <path d="M12,12 Q2,18 0,28 L8,30 L10,20 L10,56 L54,56 L54,20 L56,30 L64,28 Q62,18 52,12 Q44,8 32,8 Q20,8 12,12 Z" fill="#3a6a3a"/>
          <path d="M12,12 Q20,16 32,16 Q44,16 52,12" fill="none" stroke="#2a5a2a" strokeWidth="3" strokeLinecap="round"/>
          <line x1="32" y1="22" x2="32" y2="56" stroke="#2a5a2a" strokeWidth="2.5"/>
          {[28,36,44,52].map(y=><circle key={y} cx="32" cy={y} r="2.5" fill="#c8a860"/>)}
          <rect x="10" y="10" width="44" height="6" fill="#2a5a2a" rx="3" opacity="0.6"/>
        </g>
      )}
      {id === "cape" && (
        <g>
          <path d="M20,4 Q4,24 6,58 Q32,44 58,58 Q60,24 44,4 Z" fill="#cc0000" stroke="#880000" strokeWidth="1.5"/>
          <path d="M20,4 Q32,14 44,4 Q38,20 32,18 Q26,20 20,4 Z" fill="#ffdd00"/>
          <path d="M20,4 Q32,10 44,4" fill="none" stroke="#aa0000" strokeWidth="2"/>
          <path d="M10,30 Q32,24 54,30" stroke="#aa0000" strokeWidth="1" fill="none" opacity="0.4"/>
          <path d="M8,44 Q32,36 56,44" stroke="#aa0000" strokeWidth="1" fill="none" opacity="0.4"/>
        </g>
      )}
      {id === "armor" && (
        <g>
          <path d="M14,14 Q4,20 2,30 L8,32 L10,22 L10,56 L54,56 L54,22 L56,32 L62,30 Q60,20 50,14 Q44,8 32,8 Q20,8 14,14 Z" fill="#9098a8" stroke="#606870" strokeWidth="1.5"/>
          <path d="M14,14 Q20,18 32,18 Q44,18 50,14" fill="none" stroke="#707880" strokeWidth="2.5" strokeLinecap="round"/>
          <circle cx="32" cy="26" r="8" fill="#ffd700" stroke="#c8a820" strokeWidth="1.5"/>
          <circle cx="32" cy="26" r="4" fill="#f0c000"/>
          {[34,42,50].map(y=><path key={y} d={`M10,${y} Q32,${y+4} 54,${y}`} stroke="#707880" strokeWidth="1.5" fill="none"/>)}
          <rect x="10" y="12" width="44" height="5" fill="#808890" rx="2" opacity="0.7"/>
        </g>
      )}

      {/* ── PANTS ── */}
      {id === "shorts" && (
        <g>
          <path d="M8,6 L8,36 Q20,40 32,40 Q44,40 56,36 L56,6 Z" fill="#6ab0e0"/>
          <line x1="32" y1="6" x2="32" y2="38" stroke="#5090c0" strokeWidth="2"/>
          <rect x="6" y="6" width="52" height="8" fill="#5090c0" rx="2"/>
          <rect x="24" y="8" width="16" height="6" fill="#80c0f0" rx="1" opacity="0.5"/>
        </g>
      )}
      {id === "jeans" && (
        <g>
          <path d="M8,4 L6,58 Q18,62 30,58 L32,38 L34,58 Q46,62 58,58 L56,4 Z" fill="#3a5a9a"/>
          <line x1="32" y1="4" x2="32" y2="40" stroke="#2a4080" strokeWidth="2"/>
          <rect x="6" y="4" width="52" height="9" fill="#2a4080" rx="2"/>
          <rect x="22" y="6" width="20" height="7" fill="#c8a860" rx="1"/>
          <path d="M8,22 Q20,20 30,22" stroke="#2a4080" strokeWidth="1" fill="none" opacity="0.4"/>
          <path d="M56,22 Q44,20 34,22" stroke="#2a4080" strokeWidth="1" fill="none" opacity="0.4"/>
          <path d="M8,36 Q20,34 30,36" stroke="#2a4080" strokeWidth="1" fill="none" opacity="0.4"/>
          <path d="M56,36 Q44,34 34,36" stroke="#2a4080" strokeWidth="1" fill="none" opacity="0.4"/>
        </g>
      )}
      {id === "chinos" && (
        <g>
          <path d="M8,4 L6,58 Q18,62 30,58 L32,38 L34,58 Q46,62 58,58 L56,4 Z" fill="#c8a860"/>
          <line x1="32" y1="4" x2="32" y2="40" stroke="#a88840" strokeWidth="2"/>
          <rect x="6" y="4" width="52" height="9" fill="#a88840" rx="2"/>
          <path d="M8,24 Q20,22 30,24" stroke="#a88840" strokeWidth="1" fill="none" opacity="0.4"/>
          <path d="M56,24 Q44,22 34,24" stroke="#a88840" strokeWidth="1" fill="none" opacity="0.4"/>
        </g>
      )}
      {id === "suit_pants" && (
        <g>
          <path d="M8,4 L6,58 Q18,62 30,58 L32,38 L34,58 Q46,62 58,58 L56,4 Z" fill="#2e2e4e"/>
          <line x1="32" y1="4" x2="32" y2="40" stroke="#1e1e3e" strokeWidth="2"/>
          <rect x="6" y="4" width="52" height="9" fill="#1e1e3e" rx="2"/>
          <line x1="14" y1="18" x2="14" y2="58" stroke="#404060" strokeWidth="1"/>
          <line x1="50" y1="18" x2="50" y2="58" stroke="#404060" strokeWidth="1"/>
        </g>
      )}

      {/* ── VEHICLES ── */}
      {id === "bicycle" && (
        <g>
          <circle cx="14" cy="44" r="14" fill="none" stroke="#666" strokeWidth="2.5"/>
          <circle cx="14" cy="44" r="4"  fill="#888"/>
          <circle cx="50" cy="44" r="14" fill="none" stroke="#666" strokeWidth="2.5"/>
          <circle cx="50" cy="44" r="4"  fill="#888"/>
          <line x1="14" y1="44" x2="32" y2="22" stroke="#555" strokeWidth="2"/>
          <line x1="32" y1="22" x2="50" y2="44" stroke="#555" strokeWidth="2"/>
          <line x1="32" y1="22" x2="32" y2="44" stroke="#555" strokeWidth="2"/>
          <line x1="25" y1="22" x2="39" y2="22" stroke="#555" strokeWidth="2.5"/>
          <line x1="14" y1="44" x2="26" y2="50" stroke="#555" strokeWidth="2"/>
          <line x1="50" y1="44" x2="38" y2="50" stroke="#555" strokeWidth="2"/>
        </g>
      )}
      {id === "scooter" && (
        <g>
          <circle cx="10" cy="50" r="12" fill="none" stroke="#555" strokeWidth="2.5"/>
          <circle cx="54" cy="50" r="12" fill="none" stroke="#555" strokeWidth="2.5"/>
          <rect x="10" y="36" width="44" height="8" fill="#e05050" rx="4"/>
          <rect x="36" y="14" width="8" height="24" fill="#e05050" rx="3"/>
          <path d="M40,14 L28,14" stroke="#555" strokeWidth="3" strokeLinecap="round"/>
          <path d="M10,44 Q32,38 54,44" stroke="#c03030" strokeWidth="1.5" fill="none" opacity="0.5"/>
          <circle cx="10" cy="50" r="4" fill="#777"/>
          <circle cx="54" cy="50" r="4" fill="#777"/>
        </g>
      )}
      {id === "car" && (
        <g>
          <rect x="2"  y="32" width="60" height="22" fill="#e04848" rx="5"/>
          <path d="M6,32 Q12,14 28,12 Q40,12 52,14 Q58,18 62,32 Z" fill="#e04848"/>
          <path d="M8,16 Q20,14 30,28" fill="none" stroke="#b8dff5" strokeWidth="6" strokeLinecap="round" opacity="0.9"/>
          <path d="M36,14 Q48,12 58,26" fill="none" stroke="#b8dff5" strokeWidth="6" strokeLinecap="round" opacity="0.9"/>
          <circle cx="14" cy="54" r="9" fill="#1a1a1a"/>
          <circle cx="14" cy="54" r="5" fill="#555"/>
          <circle cx="14" cy="54" r="2" fill="#888"/>
          <circle cx="50" cy="54" r="9" fill="#1a1a1a"/>
          <circle cx="50" cy="54" r="5" fill="#555"/>
          <circle cx="50" cy="54" r="2" fill="#888"/>
          <rect x="2"  y="36" width="8" height="5" fill="#ffee44" rx="1"/>
          <rect x="54" y="36" width="8" height="5" fill="#ff5555" rx="1"/>
          <path d="M2,42 Q32,38 62,42" stroke="#c03030" strokeWidth="1" fill="none" opacity="0.4"/>
        </g>
      )}
      {id === "sports_car" && (
        <g>
          <rect x="0"  y="36" width="64" height="18" fill="#cc1818" rx="4"/>
          <path d="M2,36 Q10,14 26,10 Q40,10 52,14 Q60,20 62,36 Z" fill="#cc1818"/>
          <path d="M6,16 Q18,12 30,24" fill="none" stroke="#b8dff5" strokeWidth="7" strokeLinecap="round" opacity="0.9"/>
          <path d="M36,12 Q50,10 60,26" fill="none" stroke="#b8dff5" strokeWidth="7" strokeLinecap="round" opacity="0.9"/>
          <circle cx="12" cy="54" r="9" fill="#1a1a1a"/>
          <circle cx="12" cy="54" r="5" fill="#444"/>
          <circle cx="12" cy="54" r="2" fill="#888"/>
          <circle cx="52" cy="54" r="9" fill="#1a1a1a"/>
          <circle cx="52" cy="54" r="5" fill="#444"/>
          <circle cx="52" cy="54" r="2" fill="#888"/>
          <rect x="0"  y="40" width="8" height="5" fill="#ffee44" rx="1"/>
          <rect x="56" y="40" width="8" height="5" fill="#ff5555" rx="1"/>
          <path d="M0,44 Q32,40 64,44" stroke="#990000" strokeWidth="1" fill="none" opacity="0.5"/>
        </g>
      )}
      {id === "rocket" && (
        <g>
          <path d="M28,58 Q16,52 14,32 Q14,6 28,2 Q32,0 36,2 Q50,6 50,32 Q48,52 36,58 Z" fill="#dde0f0" stroke="#a0a0c8" strokeWidth="1.5"/>
          <path d="M28,2 Q32,0 36,2 Q44,14 44,28 Q38,24 32,24 Q26,24 20,28 Q20,14 28,2 Z" fill="#e04040"/>
          <path d="M14,42 Q6,50 8,60 L14,56 Z" fill="#e08030"/>
          <path d="M50,42 Q58,50 56,60 L50,56 Z" fill="#e08030"/>
          <circle cx="32" cy="38" r="9" fill="#b8e0f8" stroke="#70a8c8" strokeWidth="1.5"/>
          <circle cx="32" cy="38" r="5" fill="#80c0f0"/>
          <ellipse cx="32" cy="60" rx="10" ry="6" fill="#ff8800" opacity="0.9"/>
          <ellipse cx="32" cy="64" rx="6"  ry="4" fill="#ffdd00" opacity="0.8"/>
        </g>
      )}

      {/* ── HOUSES ── */}
      {id === "tent" && (
        <g>
          <polygon points="4,58 32,8 60,58" fill="#e8c97a" stroke="#b8922a" strokeWidth="2"/>
          <rect x="22" y="36" width="20" height="22" fill="#c4874a"/>
          <line x1="32" y1="8" x2="32" y2="58" stroke="#a07820" strokeWidth="1" opacity="0.4"/>
          <path d="M4,58 Q32,52 60,58" stroke="#a07820" strokeWidth="1.5" fill="none"/>
        </g>
      )}
      {id === "house" && (
        <g>
          <rect x="4"  y="34" width="56" height="28" fill="#f0e0c8" stroke="#b8922a" strokeWidth="1.5" rx="2"/>
          <polygon points="0,36 32,8 64,36" fill="#d94040" stroke="#a02020" strokeWidth="1.5"/>
          <rect x="24" y="44" width="16" height="18" fill="#7a5030" rx="1"/>
          <rect x="6"  y="38" width="14" height="12" fill="#b8e0f8" stroke="#5090c0" strokeWidth="1" rx="2"/>
          <rect x="44" y="38" width="14" height="12" fill="#b8e0f8" stroke="#5090c0" strokeWidth="1" rx="2"/>
          <line x1="13" y1="38" x2="13" y2="50" stroke="#5090c0" strokeWidth="1" opacity="0.5"/>
          <line x1="6"  y1="44" x2="20" y2="44" stroke="#5090c0" strokeWidth="1" opacity="0.5"/>
          <line x1="51" y1="38" x2="51" y2="50" stroke="#5090c0" strokeWidth="1" opacity="0.5"/>
          <line x1="44" y1="44" x2="58" y2="44" stroke="#5090c0" strokeWidth="1" opacity="0.5"/>
        </g>
      )}
      {id === "mansion" && (
        <g>
          <rect x="2"  y="32" width="60" height="30" fill="#f5f0e8" stroke="#c0a870" strokeWidth="1.5" rx="2"/>
          <rect x="18" y="20" width="28" height="16" fill="#f5f0e8" stroke="#c0a870" strokeWidth="1.5"/>
          <polygon points="14,22 32,6 50,22" fill="#5080c0" stroke="#3060a0" strokeWidth="1.5"/>
          <rect x="24" y="44" width="16" height="18" fill="#7a5030" rx="1"/>
          <rect x="4"  y="36" width="12" height="10" fill="#b8e0f8" stroke="#5090c0" strokeWidth="1" rx="2"/>
          <rect x="48" y="36" width="12" height="10" fill="#b8e0f8" stroke="#5090c0" strokeWidth="1" rx="2"/>
          <rect x="20" y="24" width="10" height="8" fill="#b8e0f8" stroke="#5090c0" strokeWidth="1" rx="1"/>
          <rect x="34" y="24" width="10" height="8" fill="#b8e0f8" stroke="#5090c0" strokeWidth="1" rx="1"/>
          <rect x="2" y="58" width="60" height="4" fill="#c0a870" opacity="0.4"/>
        </g>
      )}
      {id === "castle" && (
        <g>
          <rect x="2"  y="30" width="60" height="32" fill="#c8c0d8" stroke="#8878a8" strokeWidth="1.5"/>
          {[2,18,34,50].map(x=>(
            <g key={x}>
              <rect x={x} y="16" width="12" height="18" fill="#c8c0d8" stroke="#8878a8" strokeWidth="1.5"/>
              <rect x={x+2} y="13" width="4" height="6" fill="#3a2858"/>
              <rect x={x+6} y="13" width="4" height="6" fill="#3a2858"/>
            </g>
          ))}
          <rect x="24" y="44" width="16" height="18" fill="#3a2858" rx="8 8 0 0"/>
          <rect x="4"  y="36" width="14" height="12" fill="#c0a0f0" stroke="#8060c0" strokeWidth="1" rx="2"/>
          <rect x="46" y="36" width="14" height="12" fill="#c0a0f0" stroke="#8060c0" strokeWidth="1" rx="2"/>
          <circle cx="32" cy="42" r="5" fill="#ffd700" stroke="#c8a820" strokeWidth="1"/>
          <path d="M2,30 L62,30" stroke="#8878a8" strokeWidth="2"/>
        </g>
      )}
    </svg>
  );
}
