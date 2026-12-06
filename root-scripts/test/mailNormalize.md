# test.js — mailNormalize() (satır 647)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  MAIL
// =====================================================================
function mailNormalize(m, i) {
    if (!m || typeof m !== "object") return null;
    if (!m.id) m.id = uid("m");
    if (!m.kim) m.kim = "Sistem";
    if (m.kime === null || m.kime === undefined) m.kime = "";
    if (!m.konu) m.konu = "(Konusuz)";
    if (m.icerik === null || m.icerik === undefined) m.icerik = "";
    if (!m.saat) m.saat = "00:00";
    if (!m.tarih) m.tarih = tarihStr();
    if (typeof m.okundu !== "boolean") m.okundu = false;
    if (m.kutu !== "gelen" && m.kutu !== "giden" && m.kutu !== "cop") m.kutu = "gelen";
    if (typeof m.yildiz !== "boolean") m.yildiz = false;
    if (typeof m.ts !== "number" || isNaN(m.ts)) m.ts = nowMs() - (i || 0) * 1000;
    return m;
}
```
