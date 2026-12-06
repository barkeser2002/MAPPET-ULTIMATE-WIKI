# codemanbilgisayar.js — cizimAksiyon() (satır 3653)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](cizimAksiyon-2.md)

```javascript
        st.yaz.ekId = "g:" + g2.id;
        kat(ctx, "ust");
        return;
    }
    if (tur === "galeri_ad") { var g3 = galeriBul(gal, arg); if (g3) modalAc(st, "galeri_ad", g3.id, g3.ad); kat(ctx, "ovl"); return; }
    if (tur === "galeri_sil") { if (galeriBul(gal, arg)) modalAc(st, "galeri_sil", arg, ""); kat(ctx, "ovl"); return; }
}
```
