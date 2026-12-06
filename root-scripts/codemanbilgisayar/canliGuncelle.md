# codemanbilgisayar.js — canliGuncelle() (satır 4400)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function canliGuncelle(c, pl, mesaj, kat) {
    try {
        var uc = pl.getUIContext();
        if (!uc || uc.isClosed() || !uc.get("pc_tik")) return;
        var st = durumAl(pl);
        if (!st.acik) return;
        if (mesaj) { toast(st, mesaj, "bilgi"); kat.ovl = 1; }
        if (kat.app && !(st.app === "posta" || st.app === "masaustu" || st.app === "haber")) delete kat.app;
        ciz(pl, st, kat, uc, null);
        uc.sendToPlayer();
        durumYaz(pl, st);
        if (mesaj) toastPlanla(c, pl, st);
    } catch (e) {}
}
```
