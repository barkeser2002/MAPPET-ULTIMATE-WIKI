# asdasdasdad.js — KORKULAR (satır 572)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 8/8 · [önceki](KORKULAR-7.md)

```javascript
        var msj = ["§f[" + botAd + "] §7merhaba, sen misin?", "§f[" + botAd + "] §7az önce seni gördüm...", "§f[" + botAd + "] §7bana neden bakmıyorsun?", "§4[" + botAd + "] §carkanda duruyorum", "§4[" + botAd + "] §cdön ve bak", "§4[" + botAd + "] §4kaçamazsın"];
        try { h.send("§e" + botAd + " sunucuya katıldı"); } catch (e) {}
        ses(c, h, "entity.player.levelup", 0.8, 1.0, 0, 0);
        isEkle(c, h.getName(), "sohbet", 24, { msj: msj, botAd: botAd, aralik: 16 });
    } },
    { id: 35, kat: "pak", ad: "Kendi Kopyaların", sn: "15 sn", ac: "Etrafında Entity 303 tarzı kopyaların belirir.", f: function (c, op, h, y) { isEkle(c, h.getName(), "kopya", 15, { aralik: 8, adet: 6 }); efektVer(h, "nausea", tk(6, y), 0); dongu(c, h, "kalp", 15, y); baslik(h, "§4§lSEN", "§7Hepsi sensin..."); } },
    { id: 36, kat: "pak", ad: "Siyah Sarmal", sn: "15 sn", ac: "Dönen siyah sarmal daralır.", f: function (c, op, h, y) { isEkle(c, h.getName(), "sarmal", 15, { mesafe: 2.5 }); efektVer(h, "blindness", tk(3, y), 0); dongu(c, h, "fisilti", 15, y); } },
    // v1.3: Entity 303 Takibi
    { id: 48, kat: "pak", ad: "Entity 303 Takibi", sn: "~20 sn", ac: "Entity 303 arkanda belirir ve seni takip eder. Işınlanarak yaklaşır, kırmızı gözleri parlar ve 'kaçamazsın' der.", f: function (c, op, h, y) { isEkle(c, h.getName(), "303_takip", 20, { mesafe: 4 }); efektVer(h, "nausea", tk(4, y), 0); dongu(c, h, "kalp", 15, y); baslik(h, "§4§l303", "§c§oSeni buldum"); } }
];
```
