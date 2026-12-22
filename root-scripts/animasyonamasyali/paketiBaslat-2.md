# animasyonamasyali.js — paketiBaslat() (satır 1412)

[← animasyonamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](paketiBaslat.md)

```javascript
    if (test)
    {
        p.send("§a[Animasyon] TEST başladı: tüm animasyonlar sırayla oynatılacak (çakılışta şimşekler çarpar). Durdurmak için animTest'i tekrar çalıştır.");
        p.sendActionBar("§b[Animasyon Testi] §f" + DURUM_ADLARI[TEST_LISTESI[0][0]] + " §7(1/" + TEST_LISTESI.length + ")");
    }
    else
    {
        p.send("§a[Animasyon] Doom paketi açıldı." + (yedek ? " §e(Yedek morph kullanıldı.)" : "") + " §7Kapatmak için scripti tekrar çalıştır.");
    }

    dongu(c, String(p.getName()), st.getNumber(K_LOOP), d);
}
```
