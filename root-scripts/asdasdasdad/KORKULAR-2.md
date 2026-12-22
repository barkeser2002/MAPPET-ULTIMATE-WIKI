# asdasdasdad.js — KORKULAR (satır 572)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 2/8 · [önceki](KORKULAR.md) · [sonraki](KORKULAR-3.md)

```javascript
    { id: 37, kat: "ses", ad: "Zombi Sürüsü", sn: "anlık", ac: "Etrafında zombi sesleri.", f: function (c, op, h, y) { for (var i = 0; i < 5; i++) sesRastgele(c, h, "entity.zombie.ambient", 0.8, 0.5 + Math.random() * 0.3, 4 + Math.random() * 8); } },
    { id: 38, kat: "ses", ad: "Çocuk Ağlaması", sn: "anlık", ac: "Uzaktan çocuk ağlaması.", f: function (c, op, h, y) { sesRastgele(c, h, "entity.villager.ambient", 0.9, 1.5, 10); try { h.send("§8§oNerede bu çocuk..."); } catch (e) {} } },

    // ---------------- GÖRÜNTÜ ----------------
    { id: 10, kat: "gor", ad: "Ani Karanlık", sn: "3 sn", ac: "Ekran kararır.", f: function (c, op, h, y) { efektVer(h, "blindness", tk(3, y), 0); } },
    { id: 11, kat: "gor", ad: "Titreyen Işık", sn: "20 sn", ac: "Bozuk lamba gibi titrer.", f: function (c, op, h, y) { dongu(c, h, "flas", 20, y); } },
    { id: 12, kat: "gor", ad: "Hayalet Sisi", sn: "anlık", ac: "Duman ve portal partikülleri.", f: function (c, op, h, y) { parcacik(c, h, "smoke", 40, 1.2, 1.0, 0.02); parcacik(c, h, "portal", 30, 1.0, 1.2, 0.5); } },
    { id: 13, kat: "gor", ad: "Arkanda Başlığı", sn: "anlık", ac: "'ARKANDA' yazısı.", f: function (c, op, h, y) { baslik(h, "§4§lARKANDA", "§7Sakın dönüp bakma..."); } },
    { id: 14, kat: "gor", ad: "Bulanık Görüş", sn: "10 sn", ac: "Ekran bulanır.", f: function (c, op, h, y) { efektVer(h, "nausea", tk(10, y), 0); } },
    { id: 15, kat: "gor", ad: "Kaç Uyarısı", sn: "anlık", ac: "'KAÇ' yazısı + kısa körlük.", f: function (c, op, h, y) { baslik(h, "§4§lKAÇ", "§c§oÇok geç olmadan..."); efektVer(h, "blindness", tk(1.5, y), 0); } },
    // v1.3: Silüet artık partikül tabanlı (Steve YOK)
```
