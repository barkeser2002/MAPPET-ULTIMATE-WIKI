# asdasdasdad.js — KORKULAR (satır 572)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 7/8 · [önceki](KORKULAR-6.md) · [sonraki](KORKULAR-8.md)

```javascript
    // ---------------- KÂBUS PAKETİ ----------------
    { id: 26, kat: "pak", ad: "Kâbus", sn: "~25 sn", ac: "Körlük + bulantı + yavaşlama + kalp + fısıltı + 'KÂBUS'.", f: function (c, op, h, y) { efektVer(h, "blindness", tk(6, y), 0); efektVer(h, "nausea", tk(12, y), 0); efektVer(h, "slowness", tk(10, y), 1); baslik(h, "§4§lKÂBUS", "§7Uyanamıyorsun..."); ses(c, h, "ambient.cave", 1.0, 0.8, 0, 0); dongu(c, h, "kalp", 15, y); dongu(c, h, "fisilti", 25, y); } },
    { id: 27, kat: "pak", ad: "Takip Ediliyorsun", sn: "~15 sn", ac: "Adım sesleri + kalp + 'izleniyorsun'.", f: function (c, op, h, y) { try { h.send("§8§oBiri seni izliyor..."); } catch (e) {} dongu(c, h, "adim", 15, y); dongu(c, h, "kalp", 15, y); } },
    { id: 28, kat: "pak", ad: "Paranormal Gece", sn: "~20 sn", ac: "Kapı + mağara + çığlık + sis + titreyen ışık.", f: function (c, op, h, y) { sesRastgele(c, h, "block.wooden_door.open", 1.0, 0.6, 5); ses(c, h, "ambient.cave", 1.0, 1.0, 0, 0); sesRastgele(c, h, "entity.ghast.scream", 0.6, 0.5, 14); parcacik(c, h, "smoke", 40, 1.2, 1.0, 0.02); dongu(c, h, "flas", 20, y); dongu(c, h, "fisilti", 25, y); } },
    { id: 34, kat: "pak", ad: "Sohbet Eden Yabancı", sn: "~24 sn", ac: "Rastgele biri katılır, seninle konuşur, korkunç şeyler söyler ve ayrılır.", f: function (c, op, h, y) {
        var botAd = rastgeleDiger(c, h, op);
        if (botAd === "Bilinmeyen") botAd = "Oyuncu_" + Math.floor(Math.random() * 99);
```
