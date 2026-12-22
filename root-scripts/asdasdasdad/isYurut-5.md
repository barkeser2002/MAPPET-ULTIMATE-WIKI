# asdasdasdad.js — isYurut() (satır 316)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](isYurut-4.md) · [sonraki](isYurut-6.md)

```javascript
            j.leftSent = true;
        }
    }

    // =================================================================
    //  v1.3 — YENİ: EKRAN EFEKTLERİ
    // =================================================================
    else if (t === "ekran_yuz") {
        // Korkunç yüz: büyük semboller + kırmızı başlık
        if (j.i === 0) {
            baslik(h, "§4§l☠", "§c§oSeni görüyorum");
            ses(c, h, "entity.wither.ambient", 0.6, 0.5, 0, 0);
        }
        if (j.i === 8) baslik(h, "§4§l☠ ☠ ☠", "§c§oArkanda");
        if (j.i === 16) baslik(h, "§4§l█☠█", "§4§oKAÇ");
        if (j.i === 24) baslik(h, "§4§l☠", "§7§o...");
    }

    else if (t === "ekran_goz") {
        // Kapanıp açılan koca göz
        var faz = j.i % 12;
        if (faz === 0) baslik(h, "§4§l◉", "§7§oGözünü kırpma");
        else if (faz === 4) baslik(h, "§4§l─", "§7§o...");
        else if (faz === 8) baslik(h, "§4§l◉", "§c§oSeni izliyor");
        if (j.i === 0) ses(c, h, "entity.endermen.stare", 0.5, 0.7, 0, 0);
    }

    else if (t === "ekran_kan") {
        // Kanlı ekran: kırmızı başlık + kırmızı partiküller
        if (j.i === 0) {
            baslik(h, "§4§lKAN", "§c§oHer yer kan");
            ses(c, h, "entity.ghast.scream", 0.7, 0.5, 0, 0);
        }
        if (j.i % 10 === 0) parcacik(c, h, "redstone", 15, 1.5, 1.2, 0.1);
        if (j.i === 20) baslik(h, "§4§l█", "§4§oDurma");
    }
```
