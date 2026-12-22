# lokianimasyon.js — paketiBaslat() (satır 1503)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](paketiBaslat.md)

```javascript
    if (test)
    {
        p.send("\u00a7a[Loki] TEST ba\u015flad\u0131: t\u00fcm animasyonlar s\u0131rayla oynat\u0131lacak (sihirli ini\u015fte kopyalar belirir). Durdurmak i\u00e7in animTest'i tekrar \u00e7al\u0131\u015ft\u0131r.");
        p.sendActionBar("\u00a7a[Loki Testi] \u00a7f" + DURUM_ADLARI[TEST_LISTESI[0][0]] + " \u00a77(1/" + TEST_LISTESI.length + ")");
    }
    else
    {
        p.send("\u00a7a[Loki] Hileler Tanr\u0131s\u0131 paketi a\u00e7\u0131ld\u0131." + (yedek ? " \u00a7e(Yedek morph kullan\u0131ld\u0131.)" : "") + " \u00a77Kapatmak i\u00e7in scripti tekrar \u00e7al\u0131\u015ft\u0131r.");
    }

    dongu(c, String(p.getName()), st.getNumber(K_LOOP), d);
}
```
