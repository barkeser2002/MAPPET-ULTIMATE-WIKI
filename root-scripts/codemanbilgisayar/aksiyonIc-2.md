# codemanbilgisayar.js — aksiyonIc() (satır 3249)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](aksiyonIc.md)

```javascript
        kutuYaz(pName(p), kutu);
        haberTumu(p);
        st.gecmis = [];
        bildir(ctx, st, "Tum bildirimler okundu.", "iyi");
        hepsi(ctx); return;
    }

    if (tur.indexOf("posta") === 0 || tur.indexOf("rehber") === 0 || tur === "ek_sayfa") { postaAksiyon(c, p, st, tur, arg, ctx); return; }
    if (tur.indexOf("dosya") === 0) { dosyaAksiyon(c, p, st, tur, arg, ctx); return; }
    if (tur.indexOf("cizim") === 0 || tur.indexOf("galeri") === 0) { cizimAksiyon(c, p, st, tur, arg, ctx); return; }
    if (tur.indexOf("haber") === 0) { haberAksiyon(c, p, st, tur, arg, ctx); return; }
    if (tur.indexOf("ayar") === 0) { ayarAksiyon(c, p, st, tur, arg, ctx); return; }
    if (tur.indexOf("hesap") === 0) { hesapAksiyon(p, st, tur, arg, ctx); return; }
    if (tur.indexOf("mayin") === 0) { mayinAksiyon(p, st, tur, arg, ctx); return; }
}
```
