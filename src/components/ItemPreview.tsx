interface Props { id: string }

export default function ItemPreview({ id }: Props) {
  return (
    <svg viewBox="0 0 60 60" width="60" height="60" xmlns="http://www.w3.org/2000/svg">

      {/* ── SHIRTS ── */}
      {id === "tshirt" && (
        <g>
          <rect x="14" y="18" width="32" height="30" fill="#e05050" rx="5" />
          <rect x="4"  y="22" width="14" height="22" fill="#e05050" rx="4" />
          <rect x="42" y="22" width="14" height="22" fill="#e05050" rx="4" />
          <path d="M14,18 Q30,28 46,18" fill="#c03030" />
        </g>
      )}
      {id === "printed_shirt" && (
        <g>
          <rect x="14" y="18" width="32" height="30" fill="#e09030" rx="5" />
          <rect x="4"  y="22" width="14" height="22" fill="#e09030" rx="4" />
          <rect x="42" y="22" width="14" height="22" fill="#e09030" rx="4" />
          <circle cx="30" cy="34" r="6" fill="#fff" opacity="0.5" />
          <circle cx="22" cy="40" r="4" fill="#fff" opacity="0.4" />
          <circle cx="38" cy="40" r="4" fill="#fff" opacity="0.4" />
        </g>
      )}
      {id === "sweater" && (
        <g>
          <rect x="12" y="18" width="36" height="32" fill="#5080c0" rx="6" />
          <rect x="2"  y="22" width="14" height="24" fill="#5080c0" rx="5" />
          <rect x="44" y="22" width="14" height="24" fill="#5080c0" rx="5" />
          <rect x="12" y="18" width="36" height="8" fill="#3a60a0" rx="6" />
          {[0,1,2,3,4].map(i => <line key={i} x1="12" y1={30+i*5} x2="48" y2={30+i*5} stroke="#3a60a0" strokeWidth="1.5" />)}
        </g>
      )}
      {id === "dress_shirt" && (
        <g>
          <rect x="14" y="18" width="32" height="30" fill="#f0f0ff" rx="5" stroke="#ccc" strokeWidth="1" />
          <rect x="4"  y="22" width="14" height="22" fill="#f0f0ff" rx="4" stroke="#ccc" strokeWidth="1" />
          <rect x="42" y="22" width="14" height="22" fill="#f0f0ff" rx="4" stroke="#ccc" strokeWidth="1" />
          <polygon points="22,18 30,30 30,18" fill="#e0e0ff" />
          <polygon points="38,18 30,30 30,18" fill="#e0e0ff" />
          {[0,1,2,3].map(i => <circle key={i} cx="30" cy={32+i*5} r="1.5" fill="#888" />)}
        </g>
      )}
      {id === "suit_jacket" && (
        <g>
          <rect x="12" y="18" width="36" height="32" fill="#303050" rx="5" />
          <rect x="2"  y="22" width="14" height="24" fill="#303050" rx="4" />
          <rect x="44" y="22" width="14" height="24" fill="#303050" rx="4" />
          <polygon points="20,18 30,32 30,18" fill="#252545" />
          <polygon points="40,18 30,32 30,18" fill="#252545" />
          <rect x="27" y="28" width="6" height="8" fill="#f0f0ff" rx="1" />
        </g>
      )}
      {id === "tuxedo" && (
        <g>
          <rect x="12" y="18" width="36" height="32" fill="#111" rx="5" />
          <rect x="2"  y="22" width="14" height="24" fill="#111" rx="4" />
          <rect x="44" y="22" width="14" height="24" fill="#111" rx="4" />
          <polygon points="20,18 30,32 30,18" fill="white" />
          <polygon points="40,18 30,32 30,18" fill="white" />
          <circle cx="30" cy="30" r="3" fill="#cc0000" />
        </g>
      )}

      {/* ── HEAD ── */}
      {id === "baseball_cap" && (
        <g>
          <ellipse cx="30" cy="28" rx="22" ry="10" fill="#e04040" />
          <rect x="12" y="20" width="36" height="14" fill="#e04040" rx="7" />
          <ellipse cx="16" cy="30" rx="12" ry="5" fill="#c02020" />
        </g>
      )}
      {id === "winter_hat" && (
        <g>
          <rect x="10" y="18" width="40" height="26" fill="#e05050" rx="10" />
          <rect x="6"  y="38" width="48" height="8"  fill="#f0f0f0" rx="4" />
          <circle cx="30" cy="16" r="6" fill="#f0f0f0" />
        </g>
      )}
      {id === "top_hat" && (
        <g>
          <rect x="16" y="12" width="28" height="30" fill="#111" rx="2" />
          <rect x="6"  y="40" width="48" height="6"  fill="#111" rx="2" />
          <rect x="16" y="40" width="28" height="3" fill="#555" />
        </g>
      )}
      {id === "crown" && (
        <g>
          <rect x="8"  y="30" width="44" height="16" fill="#ffd700" stroke="#cc9900" strokeWidth="1.5" />
          <polygon points="8,30 16,14 24,30"  fill="#ffd700" stroke="#cc9900" strokeWidth="1.5" />
          <polygon points="24,30 30,10 36,30" fill="#ffd700" stroke="#cc9900" strokeWidth="1.5" />
          <polygon points="36,30 44,14 52,30" fill="#ffd700" stroke="#cc9900" strokeWidth="1.5" />
          <circle cx="16" cy="22" r="3.5" fill="#e04040" />
          <circle cx="30" cy="18" r="3.5" fill="#4040e0" />
          <circle cx="44" cy="22" r="3.5" fill="#e04040" />
        </g>
      )}

      {/* ── ACCESSORIES ── */}
      {id === "sunglasses" && (
        <g>
          <rect x="6"  y="22" width="20" height="14" rx="5" fill="#60c8e0" opacity="0.85" stroke="#222" strokeWidth="2" />
          <rect x="34" y="22" width="20" height="14" rx="5" fill="#60c8e0" opacity="0.85" stroke="#222" strokeWidth="2" />
          <line x1="26" y1="29" x2="34" y2="29" stroke="#222" strokeWidth="2" />
          <line x1="3"  y1="29" x2="6"  y2="29" stroke="#222" strokeWidth="2" />
          <line x1="54" y1="29" x2="57" y2="29" stroke="#222" strokeWidth="2" />
        </g>
      )}
      {id === "cool_glasses" && (
        <g>
          <rect x="5"  y="20" width="22" height="16" rx="7" fill="#ffcc00" opacity="0.9" stroke="#b8860b" strokeWidth="2" />
          <rect x="33" y="20" width="22" height="16" rx="7" fill="#ffcc00" opacity="0.9" stroke="#b8860b" strokeWidth="2" />
          <line x1="27" y1="28" x2="33" y2="28" stroke="#b8860b" strokeWidth="2" />
          <line x1="2"  y1="28" x2="5"  y2="28" stroke="#b8860b" strokeWidth="2" />
          <line x1="55" y1="28" x2="58" y2="28" stroke="#b8860b" strokeWidth="2" />
        </g>
      )}
      {id === "vr_glasses" && (
        <g>
          <rect x="4"  y="18" width="52" height="22" rx="6" fill="#222" stroke="#555" strokeWidth="1.5" />
          <rect x="7"  y="21" width="20" height="14" rx="3" fill="#0af" opacity="0.65" />
          <rect x="33" y="21" width="20" height="14" rx="3" fill="#0af" opacity="0.65" />
          <line x1="1"  y1="29" x2="4"  y2="29" stroke="#444" strokeWidth="2" />
          <line x1="56" y1="29" x2="59" y2="29" stroke="#444" strokeWidth="2" />
        </g>
      )}

      {/* ── OUTERWEAR ── */}
      {id === "hoodie" && (
        <g>
          <rect x="12" y="16" width="36" height="34" fill="#5080d0" rx="6" />
          <rect x="2"  y="20" width="14" height="26" fill="#5080d0" rx="5" />
          <rect x="44" y="20" width="14" height="26" fill="#5080d0" rx="5" />
          <path d="M12,16 Q30,28 48,16" fill="#4060b0" />
          <rect x="20" y="16" width="20" height="20" fill="#4060b0" rx="4" />
        </g>
      )}
      {id === "winter_coat" && (
        <g>
          <rect x="10" y="14" width="40" height="36" fill="#3a6a3a" rx="6" />
          <rect x="0"  y="18" width="14" height="28" fill="#3a6a3a" rx="5" />
          <rect x="46" y="18" width="14" height="28" fill="#3a6a3a" rx="5" />
          <rect x="10" y="14" width="40" height="10" fill="#2a5a2a" rx="6" />
          <line x1="30" y1="28" x2="30" y2="50" stroke="#2a5a2a" strokeWidth="2" />
          {[0,1,2].map(i => <circle key={i} cx="30" cy={32+i*7} r="2" fill="#c8a860" />)}
        </g>
      )}
      {id === "cape" && (
        <g>
          <path d="M18,8 Q4,30 8,56 Q30,44 52,56 Q56,30 42,8 Z" fill="#cc0000" stroke="#880000" strokeWidth="1.5" />
          <path d="M18,8 Q30,18 42,8" fill="#aa0000" />
          <path d="M18,8 Q30,14 42,8 Q36,22 30,20 Q24,22 18,8 Z" fill="#ffdd00" />
        </g>
      )}
      {id === "armor" && (
        <g>
          <rect x="10" y="14" width="40" height="36" fill="#a0a8b0" rx="4" stroke="#606870" strokeWidth="1.5" />
          <rect x="0"  y="18" width="14" height="26" fill="#a0a8b0" rx="4" stroke="#606870" strokeWidth="1.5" />
          <rect x="46" y="18" width="14" height="26" fill="#a0a8b0" rx="4" stroke="#606870" strokeWidth="1.5" />
          <rect x="10" y="14" width="40" height="10" fill="#808890" rx="4" />
          <path d="M10,30 Q30,38 50,30" stroke="#606870" strokeWidth="2" fill="none" />
          <path d="M10,40 Q30,48 50,40" stroke="#606870" strokeWidth="2" fill="none" />
          <circle cx="30" cy="22" r="5" fill="#ffd700" stroke="#c8a820" strokeWidth="1" />
        </g>
      )}

      {/* ── PANTS ── */}
      {id === "shorts" && (
        <g>
          <rect x="10" y="10" width="40" height="22" fill="#6ab0e0" rx="4" />
          <line x1="30" y1="10" x2="30" y2="32" stroke="#5090c0" strokeWidth="2" />
          <rect x="8"  y="10" width="44" height="6" fill="#5090c0" rx="2" />
        </g>
      )}
      {id === "jeans" && (
        <g>
          <rect x="10" y="6" width="40" height="46" fill="#3a5a9a" rx="4" />
          <line x1="30" y1="6" x2="30" y2="52" stroke="#2a4a8a" strokeWidth="2" />
          <rect x="8"  y="6" width="44" height="8" fill="#2a4a8a" rx="2" />
          <rect x="22" y="8" width="16" height="6" fill="#c8a860" rx="1" />
        </g>
      )}
      {id === "chinos" && (
        <g>
          <rect x="10" y="6" width="40" height="46" fill="#c8a860" rx="4" />
          <line x1="30" y1="6" x2="30" y2="52" stroke="#a88840" strokeWidth="2" />
          <rect x="8"  y="6" width="44" height="8" fill="#a88840" rx="2" />
        </g>
      )}
      {id === "suit_pants" && (
        <g>
          <rect x="10" y="6" width="40" height="46" fill="#303050" rx="4" />
          <line x1="30" y1="6" x2="30" y2="52" stroke="#202040" strokeWidth="2" />
          <rect x="8"  y="6" width="44" height="8" fill="#202040" rx="2" />
          <line x1="16" y1="20" x2="16" y2="52" stroke="#404060" strokeWidth="1" />
          <line x1="44" y1="20" x2="44" y2="52" stroke="#404060" strokeWidth="1" />
        </g>
      )}

      {/* ── VEHICLES ── */}
      {id === "bicycle" && (
        <g>
          <circle cx="14" cy="42" r="12" fill="none" stroke="#555" strokeWidth="2.5" />
          <circle cx="46" cy="42" r="12" fill="none" stroke="#555" strokeWidth="2.5" />
          <line x1="14" y1="42" x2="30" y2="24" stroke="#555" strokeWidth="2" />
          <line x1="30" y1="24" x2="46" y2="42" stroke="#555" strokeWidth="2" />
          <line x1="30" y1="24" x2="30" y2="42" stroke="#555" strokeWidth="2" />
          <line x1="24" y1="24" x2="36" y2="24" stroke="#555" strokeWidth="2" />
        </g>
      )}
      {id === "scooter" && (
        <g>
          <circle cx="10" cy="46" r="10" fill="none" stroke="#444" strokeWidth="2.5" />
          <circle cx="50" cy="46" r="10" fill="none" stroke="#444" strokeWidth="2.5" />
          <rect x="10" y="34" width="40" height="8" fill="#e05050" rx="4" />
          <rect x="34" y="14" width="8" height="22" fill="#e05050" rx="3" />
          <line x1="38" y1="14" x2="26" y2="14" stroke="#444" strokeWidth="2.5" />
        </g>
      )}
      {id === "car" && (
        <g>
          <rect x="2"  y="30" width="56" height="20" fill="#e04848" rx="5" />
          <rect x="10" y="16" width="40" height="18" fill="#e04848" rx="8" />
          <rect x="12" y="18" width="16" height="12" fill="#90c8f0" rx="3" />
          <rect x="32" y="18" width="16" height="12" fill="#90c8f0" rx="3" />
          <circle cx="14" cy="50" r="8" fill="#222" /><circle cx="14" cy="50" r="4" fill="#888" />
          <circle cx="46" cy="50" r="8" fill="#222" /><circle cx="46" cy="50" r="4" fill="#888" />
        </g>
      )}
      {id === "sports_car" && (
        <g>
          <rect x="2"  y="34" width="56" height="16" fill="#cc2020" rx="4" />
          <path d="M6,34 Q18,14 36,14 Q50,14 56,34 Z" fill="#cc2020" />
          <path d="M10,16 Q22,16 30,28" fill="none" stroke="#90c8f0" strokeWidth="6" strokeLinecap="round" />
          <path d="M34,16 Q44,16 52,28" fill="none" stroke="#90c8f0" strokeWidth="6" strokeLinecap="round" />
          <circle cx="14" cy="50" r="7" fill="#222" /><circle cx="14" cy="50" r="3" fill="#aaa" />
          <circle cx="46" cy="50" r="7" fill="#222" /><circle cx="46" cy="50" r="3" fill="#aaa" />
          <rect x="2"  y="36" width="6" height="4" fill="#ffee44" rx="1" />
          <rect x="52" y="36" width="6" height="4" fill="#ff4444" rx="1" />
        </g>
      )}
      {id === "rocket" && (
        <g>
          <ellipse cx="30" cy="32" rx="12" ry="26" fill="#e0e0f0" stroke="#a0a0d0" strokeWidth="1.5" />
          <ellipse cx="30" cy="10" rx="12" ry="14" fill="#e04040" />
          <rect x="6"  y="46" width="8" height="14" fill="#e08030" transform="rotate(-20,10,53)" />
          <rect x="46" y="46" width="8" height="14" fill="#e08030" transform="rotate(20,50,53)" />
          <circle cx="30" cy="30" r="6" fill="#90c8f0" stroke="#5090c0" strokeWidth="1.5" />
          <ellipse cx="30" cy="58" rx="8" ry="5" fill="#ff8c00" opacity="0.8" />
        </g>
      )}

      {/* ── HOUSES ── */}
      {id === "tent" && (
        <g>
          <polygon points="5,55 30,10 55,55" fill="#e8c97a" stroke="#b8922a" strokeWidth="2" />
          <rect x="22" y="38" width="16" height="17" fill="#c4874a" />
        </g>
      )}
      {id === "house" && (
        <g>
          <rect x="8"  y="32" width="44" height="24" fill="#f0e0c8" stroke="#b8922a" strokeWidth="1.5" rx="2" />
          <polygon points="4,34 30,10 56,34" fill="#e05050" stroke="#aa2020" strokeWidth="1.5" />
          <rect x="22" y="40" width="16" height="16" fill="#7a5030" />
          <rect x="10" y="36" width="12" height="10" fill="#90c8f0" stroke="#5090c0" strokeWidth="1" rx="2" />
          <rect x="38" y="36" width="12" height="10" fill="#90c8f0" stroke="#5090c0" strokeWidth="1" rx="2" />
        </g>
      )}
      {id === "mansion" && (
        <g>
          <rect x="4"  y="30" width="52" height="28" fill="#f5f0e8" stroke="#c0a870" strokeWidth="1.5" rx="2" />
          <rect x="16" y="18" width="28" height="16" fill="#f5f0e8" stroke="#c0a870" strokeWidth="1.5" />
          <polygon points="12,20 30,6 48,20" fill="#6090d0" stroke="#3060a0" strokeWidth="1.5" />
          <rect x="22" y="40" width="16" height="18" fill="#7a5030" />
          <rect x="6"  y="34" width="12" height="10" fill="#90c8f0" stroke="#5090c0" strokeWidth="1" rx="2" />
          <rect x="42" y="34" width="12" height="10" fill="#90c8f0" stroke="#5090c0" strokeWidth="1" rx="2" />
        </g>
      )}
      {id === "castle" && (
        <g>
          <rect x="4"  y="28" width="52" height="30" fill="#c8c0d8" stroke="#8878a8" strokeWidth="1.5" />
          {[4, 18, 32, 46].map((x) => (
            <rect key={x} x={x} y="16" width="10" height="16" fill="#c8c0d8" stroke="#8878a8" strokeWidth="1.5" />
          ))}
          {[4, 18, 32, 46].map((x) => (
            <g key={`m${x}`}>
              <rect x={x + 1} y="14" width="3" height="5" fill="#3a2858" />
              <rect x={x + 6} y="14" width="3" height="5" fill="#3a2858" />
            </g>
          ))}
          <rect x="22" y="40" width="16" height="18" fill="#3a2858" rx="8 8 0 0" />
          <circle cx="30" cy="37" r="4" fill="#ffd700" />
        </g>
      )}

    </svg>
  );
}
