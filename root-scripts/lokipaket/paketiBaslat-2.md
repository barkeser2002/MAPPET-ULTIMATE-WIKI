# lokipaket.js — paketiBaslat() (satır 1210)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](paketiBaslat.md)

```javascript
    if (test)
    {
        bildir(p, "§a[Loki] TEST basladi: animasyonlar sirayla oynatilacak. Durdurmak icin animTest'i tekrar calistir.");

        try { p.sendActionBar("§b[Animasyon Testi] §f" + TEST_LISTESI[0][3] + " §7(1/" + TEST_LISTESI.length + ")"); }
        catch (e1) {}
    }
    else
    {
        bildir(p, "§a[Loki] Animasyon paketi acildi §7(kayitli animasyon: " + animYazi + ")" + (yedek ? " §e(Yedek morph kullanildi.)" : "") + " §7Kapatmak icin scripti tekrar calistir.");
    }

    dongu(c, String(p.getName()), st.getNumber(K_LOOP), d);
}
```
