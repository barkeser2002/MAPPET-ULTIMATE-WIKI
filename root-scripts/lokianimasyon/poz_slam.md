# lokianimasyon.js — poz_slam() (satır 694)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// S\u0130H\u0130RL\u0130 \u0130N\u0130\u015e (u: 0..1): k\u0131vrak diz \u00e7\u00f6kme, sonra aya\u011fa kalk\u0131p tiyatral selam, sonra kibirli duru\u015f
function poz_slam(d, u)
{
    var C = bosPoz();
    var yol = (u < 0.2) ? yumusat(u / 0.2) : 1;

    // \u00c7\u00f6melme: bir diz yerde, bir kol dengede, ba\u015f e\u011fik
    C.ay = -2.8 * yol;
    C.arx = 22 * yol;
    C.kom = 0.25;
    C.hx = 16 * yol;
    C.by = -5 * yol;
    C.rax = 30 * yol;
    C.raz = 24 * yol;
    C.lax = -16 * yol;
    C.laz = 30 * yol;
    C.rlx = -38 * yol;
    C.rlz = 6 * yol;
    C.llx = 34 * yol;
    C.llz = 14 * yol;

    // Tiyatral selam: g\u00f6vde \u00f6ne e\u011fik, bir kol g\u00f6\u011f\u00fcste, ba\u015f e\u011fik
    var S = bosPoz();

    S.arx = 26;
    S.kom = 1;
    S.hx = 18;
    S.by = -4;
    S.rax = 40;
    S.raz = -4;
    S.ray = -24;
    S.lax = -18;
    S.laz = 12;
    S.rlx = -4;
    S.llx = 6;
    S.rlz = 6;
    S.llz = 4;
    S.ay = -0.6;

    if (u < 0.35) return C;
    if (u < 0.62) return pozKarisim(C, S, yumusat((u - 0.35) / 0.27));
    if (u < 0.78) return S;

    return pozKarisim(S, poz_bekle(d), yumusat((u - 0.78) / 0.22));
}
```
