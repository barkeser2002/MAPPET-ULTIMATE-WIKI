# codemanbilgisayar.js — pcHandlerIc() (satır 4426)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](pcHandlerIc.md)

```javascript
        var act;
        if (px < 0 || py < 0 || px >= st.W || py >= st.H) act = st.ovl ? "ovl_kapat" : "";
        else act = aksiyonBul(st, mem, px, py);
        if (btn === 1 && act !== "cizim_px" && act !== "mayin_hucre") {
            if (st.ovl) act = "ovl_kapat";
            else if (px >= 0 && py >= 0 && px < st.W && py < st.H) act = "sagtik";
        }
        if (act && act !== "yok") aksiyon(c, p, st, act, ctx);
    } else if (last && TB[last]) {
        // yazarken canli guncellenen alanlar
        if (last === "tb_para" || last === "tb_dara" || last === "tb_rara") {
            if (last === "tb_para") st.psayfa = 0;
            if (last === "tb_dara") st.dsayfa = 0;
            if (last === "tb_rara") st.rsayfa = 0;
            ctx.kat.app = 1;
        } else if (last === "tb_kime" && st.yaz) {
            var son = lk(trim(str(st.yaz.kime).split(/[,;]/).pop()));
            if (son !== st.sonOneri) { st.sonOneri = son; ctx.kat.app = 1; }
        } else if (last === "tb_mesaj" && st.yaz) {
            // karakter sayaci her 100 karakterde bir yenilensin
            var b = Math.floor(str(st.yaz.icerik).length / 100);
            if (b !== st.sayacB) { st.sayacB = b; ctx.kat.app = 1; }
        }
    }

    if (ctx.yenidenAc) { durumYaz(p, st); yenidenAc(c, p); return; }
    var bos = true;
    for (var k in ctx.kat) if (ctx.kat.hasOwnProperty(k)) bos = false;
    if (!bos || st.tbYaz && Object.keys(st.tbYaz).length) {
        ciz(p, st, ctx.kat, uc, veri);
        uc.sendToPlayer();
    }
    durumYaz(p, st);
    if (ctx.toast) toastPlanla(c, p, st);
}
```
