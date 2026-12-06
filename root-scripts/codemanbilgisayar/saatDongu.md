# codemanbilgisayar.js — saatDongu() (satır 4342)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// her 10 sn: dakika degistiyse saati guncelle
function saatDongu(c, ad, tok) {
    try {
        basla(c);
        var p = c.getServer().getPlayer(ad);
        if (!p) return;
        var st = durumAl(p);
        if (!st.acik || st.token !== tok) return;
        var uc = p.getUIContext();
        if (!uc || uc.isClosed() || !uc.get("pc_tik")) return;
        var dk = Math.floor(nowMs() / 60000);
        if (st.sonDakika !== dk) {
            st.sonDakika = dk;
            var kat = { ust: 1 };
            if (st.app === "masaustu") kat.app = 1;
            if (st.app === "mayin" && st.my && st.my.durum === "oyun") kat.tuval = 1;
            ciz(p, st, kat, uc, null);
            uc.sendToPlayer();
            durumYaz(p, st);
        }
        c.scheduleScript(200, function (c2) { saatDongu(c2, ad, tok); });
    } catch (e) {}
}
```
