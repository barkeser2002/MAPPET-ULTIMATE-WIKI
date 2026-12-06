# codemanskilltree.js — üst seviye kod

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 11/11 · [önceki](_ust-seviye-10.md)

```javascript
    "<": 5, ">": 5, "@": 7, "I": 4, "[": 4, "]": 4, "`": 3, "f": 5, "i": 2, "k": 5, "l": 3,
    "t": 4, "|": 2, "{": 5, "}": 5, "~": 7
};
// =====================================================================
//  DOKULU CIZIM (v4)  -  kaynak paketi: assets/kanliayin/textures/...
//  CFG.dokular = false ise asagidaki v3 cizimi kullanilir.
// =====================================================================
var SEKME_IKON = { day: "kalp", kuv: "knife", kaz: "kazma", kor: "eye", gol: "moon", rit: "spiral", kadim: "star", harita: "web" };
var BEYAZ = 0xffffffff;
// Karakter nisi: kadim muhurlerine gore guclenen aura (morph bileseninin arkasinda)
var KADIM_IDLER = ["u1", "u2", "u3", "u4", "u5", "zirve"];
// Dala gore parcaciklar: [doku, kayma suresi (tick), yon (1 = kivilcim gibi, -1 = ters)]
var PARCACIK = {
    day: ["p_day", 520, 1], kuv: ["p_kuv", 240, -1], kaz: ["p_kaz", 900, -1], kor: ["p_kor", 1600, 1],
    gol: ["p_gol", 1400, 1], rit: ["p_rit", 700, 1], kadim: ["p_kadim", 1200, -1]
};
```
