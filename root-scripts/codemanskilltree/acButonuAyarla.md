# codemanskilltree.js — acButonuAyarla() (satır 1107)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function acButonuAyarla(b, v) {
    if (!b || CFG.dokular) return;
    var n = BYID[v.sec] || BYID.kok, et, aktif = false;
    if (v.acik[n.id]) et = "ACIK";
    else if (!gerekTamam(n, v)) et = "KILITLI";
    else if (v.puan < n.mal) et = "PUAN YETMIYOR";
    else { et = "AC  (" + n.mal + " PUAN)"; aktif = true; }
    // enabled(false) kullanilmiyor: mclib kilitli butona yazinin ustune kilit ikonu ciziyor.
    b.label(et);
    b.background(aktif ? 0x7a5410 : 0x241214);
    b.color(rgb(aktif ? TEMA.altin2 : TEMA.silik));
}
```
