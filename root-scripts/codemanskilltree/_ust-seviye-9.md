# codemanskilltree.js — üst seviye kod

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 9/11 · [önceki](_ust-seviye-8.md) · [sonraki](_ust-seviye-10.md)

```javascript
    ["u4", "Kan ve Golge", "moon", "Demir & Kan ile Kizil Rituel carpisti.", "ult", ["u1", "u3"], 30, 8, 5, 5, 3, 2, 7],
    ["u5", "Kabus ve Kazma", "key", "Demir & Kan ile Sonsuz Kazma birlesir.", "ult", ["u1", "u2"], 28, 8, 9, 5, 3, 2, 7],
    ["zirve", "Kabusun Kendisi", "skull", "Tum kadim muhurlerin son zirvesi.", "apex", ["u1", "u2", "u3", "u4", "u5"], 45, 10, 10, 6, 3, 3, 8]
];
var GECE_GORUSU = { gol1: true };

var SKILLS = [], BYID = {}, EDGES = [];
(function kur() {
    dugumEkle({ id: "kok", ad: "Uyanis", gl: "eye", oz: "Yolculuk burada baslar. Karanlik yollarin ilk kapisi.",
        dal: "", tier: 0, tur: "root", ata: [], can: 0, kuv: 0, kaz: 0, cev: 0, dir: 0, reg: 0, mal: 0, gece: false });
    for (var d = 0; d < SIRA.length; d++) {
        var dk = SIRA[d], liste = DAL_VERI[dk];
        for (var t = 0; t < liste.length; t++) {
            var s = liste[t], id = dk + (t + 1);
            var ata = [t === 0 ? "kok" : dk + t];
            if (t >= 7) ata.push(SIRA[(d + 1) % SIRA.length] + (t - 1));
            dugumEkle({ id: id, ad: s[0], gl: s[1], oz: s[2], dal: dk, tier: t + 1, tur: "skill", ata: ata,
                can: s[3], kuv: s[4], kaz: s[5], cev: s[6], dir: s[7], reg: s[8], mal: s[9], gece: !!GECE_GORUSU[id] });
        }
    }
    for (var u = 0; u < UST_VERI.length; u++) {
        var q = UST_VERI[u];
        dugumEkle({ id: q[0], ad: q[1], gl: q[2], oz: q[3], dal: "", tier: 10, tur: q[4], ata: q[5],
            can: q[6], kuv: q[7], kaz: q[8], cev: q[9], dir: q[10], reg: q[11], mal: q[12], gece: false });
    }
})();
// Bildirimler: agac acikken menunun icinde (bildirim katmani), kapaliyken action bar.
// o: { t: "ok" | "hata" | "bilgi" | "puan", b: baslik, n: parlatilacak dugum id }
var BILDIRIM = {
```
