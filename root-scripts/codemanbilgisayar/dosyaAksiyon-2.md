# codemanbilgisayar.js — dosyaAksiyon() (satır 3603)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](dosyaAksiyon.md)

```javascript
    if (tur === "dosya_ad") { var f4 = dosyaBul(arr, arg); if (f4) modalAc(st, "dosya_ad", f4.id, f4.ad); kat(ctx, "ovl"); return; }
    if (tur === "dosya_sil") { if (dosyaBul(arr, arg)) modalAc(st, "dosya_sil", arg, ""); kat(ctx, "ovl"); return; }
}
```
