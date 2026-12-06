# codemanmarketyonetimpaneli.js — yonetimHandler() (satır 269)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yonetimHandler.md)

```javascript
        s.fiyat = Math.min(999999, Math.max(1, typeof d.deger === "string" ? Number(d.deger.substring(1)) : s.fiyat + d.deger));
        DURUM[oyuncu] = veriKaydet(c, veri) ? "Slot #" + (idx + 1) + " fiyati " + s.fiyat + " Zumrut." : "HATA: Kaydedilemedi!";
    } else if (d.tur === "stok") {
        s.stok = Math.min(999999, Math.max(0, typeof d.deger === "string" ? Number(d.deger.substring(1)) : s.stok + d.deger));
        DURUM[oyuncu] = veriKaydet(c, veri) ? "Slot #" + (idx + 1) + " stogu " + s.stok + " adet." : "HATA: Kaydedilemedi!";
    }
    guncelle(uc, p, veri, false);
}
```
