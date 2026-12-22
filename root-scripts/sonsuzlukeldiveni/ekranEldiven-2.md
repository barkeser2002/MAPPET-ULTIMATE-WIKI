# sonsuzlukeldiveni.js — ekranEldiven() (satır 1488)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](ekranEldiven.md) · [sonraki](ekranEldiven-3.md)

```javascript
        S.button("st:" + i, on ? "\u00c7\u0131kar" : "Tak", 388, y + 2, 66, 15, on ? "ghost" : "secondary", TASLAR[i].ad + (on ? " \u00e7\u0131kar" : " tak"));
    }

    // bilgi / canl\u0131 durum
    var adayN = adaylar(c, p, ayar).length;
    var hedef = ayar.sec === 1 ? "\u2248 " + Math.round(adayN / 2) : String(Math.floor(adayN / 2)) + (adayN % 2 === 1 ? " (+tek: yaz\u0131-tura)" : "");
    var last = dget(c, "ts.last", null);

    if (seq !== null)
    {
        var el = (now - seq.t0) / 1000, f = seq.f;
        var CH = 8 * f, DS = CH + 1.5 * f, DE = DS + 8.2 * f, END = DE + 8 * f;
        var faz = el < CH ? "\u015eARJ" : (el < DS ? "\u015eAK" : (el < DE ? "TOZLA\u015eMA" : "SESS\u0130ZL\u0130K"));

        S.card(228, 222, 242, 38, TH.red);
        S.text("CANLI: " + SS + "c" + faz + SS + "7  \u2022  kalan " + SS + "f" + mmss(END - el) + SS + "7" + (seq.pro ? "  \u2022  PROVA" : ""), 240, 227, TH.dim, 0);
        S.rect(240, 243, 218, 8, 0x050307);
        S.grad(241, 244, Math.max(1, Math.round(216 * clamp(el / END, 0, 1))), 6, 0xff8a9a, 0xc41e3a);
    }
    else
    {
        S.card(228, 222, 242, 38, ayar.pro ? TH.cyan : TH.red);
        S.text("Etkilenecek: " + SS + "c" + hedef + SS + "7 / " + adayN + " oyuncu   \u2022   Mod: " + SS + "f" + (ayar.pro ? "PROVA" : (ayar.mod === 0 ? "Tozla\u015f" : "\u00d6ld\u00fcr")), 240, 227, TH.dim, 0);
        S.text(last ? "Son: " + trunc(last.o, 10) + " \u2022 " + last.k + " ki\u015fi \u2022 " + fmtTarih(last.ts) : "Daha \u00f6nce \u015faklatma yap\u0131lmad\u0131.", 240, 242, TH.faint, 0);
    }

    // ana d\u00fc\u011fme
    var izin = yetkili(p);
```
