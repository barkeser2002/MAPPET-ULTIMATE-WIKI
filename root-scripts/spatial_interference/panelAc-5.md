# spatial_interference.js — panelAc() (satır 1390)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](panelAc-4.md)

```javascript
    etiket(ui, "durum", msg !== "" ? msg : S + "8Parazit sistemi hazır.", 8, 244, 148, 14, 0xFFFFFF, 0);
    dugme(ui, "b_ui", S + "7Ekran Efekti: " + (veri.ayar.ui ? S + "aAçık" : S + "cKapalı"), 160, 242, 108, 16, argb(0xFF, 0x0B1420), "Tüm sunucuda tam ekran parazitini aç / kapat");
    dugme(ui, "b_hafif", S + "7Hafif Mod: " + (veri.ayar.hafif ? S + "aAçık" : S + "8Kapalı"), 272, 242, 96, 16, argb(0xFF, 0x0B1420), "Ekran efektlerini daha sönük ve yavaş yapar");
    dugme(ui, "b_acil", S + "c⛔ ACİL DURDUR", 372, 242, 60, 16, argb(0xFF, 0x5A1018), "Tüm bölgeleri kapatır ve ekranları temizler");

    navYaz(p, nav);
    p.openUI(ui, true);
}
```
