# codemanbilgisayar.js — toastPlanla() (satır 4366)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// toast'u ~4.5 sn sonra temizle
function toastPlanla(c, p, st) {
    try {
        var ad = pName(p), ts = st.toast ? st.toast.ts : 0;
        c.scheduleScript(92, function (c2) {
            try {
                basla(c2);
                var pl = c2.getServer().getPlayer(ad);
                if (!pl) return;
                var s2 = durumAl(pl);
                if (!s2.toast || s2.toast.ts !== ts) return;
                var uc = pl.getUIContext();
                s2.toast = null;
                durumYaz(pl, s2);
                if (!uc || uc.isClosed() || !uc.get("pc_tik")) return;
                ciz(pl, s2, { ovl: 1 }, uc, null);
                uc.sendToPlayer();
                durumYaz(pl, s2);
            } catch (e) {}
        });
    } catch (e2) {}
}
```
