# patlamaduzelt.js — main() (satır 19)

[← patlamaduzelt.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](main.md) · [sonraki](main-3.md)

```javascript
                player.send("§a[Onarım] §fYakınlardaki kaydedilmiş bölge tespit edildi (" + Math.round(minDistance) + "m). Geri yükleniyor...");
            } else {
                targetIndex = history.length - 1;
                player.send("§a[Onarım] §fYakınlarda krater bulunamadı. Son kaydedilen bölge geri yükleniyor...");
            }

            var chosen = history[targetIndex];
            blocks = chosen.blocks;
            idList = chosen.idList;
            cx = chosen.cx;
            cy = chosen.cy;
            cz = chosen.cz;
            minY = chosen.minY;
            maxY = chosen.maxY;
            radius = chosen.radius;

            // Bu krateri geçmişten silerek geri yükle (böylece tekrar tetiklenmez)
            history.splice(targetIndex, 1);
            serverStates.setString("craters_jasb", JSON.stringify(history));
        }
    }

    // 2. jasb değilse veya jasb'ın geçmişi boşsa, genel tekli yedek krateri kontrol et (Fall-back)
    if (blocks === null) {
        if (serverStates.has("last_crater_blocks")) {
            player.send("§a[Onarım] §fSon genel patlama krateri geri yükleniyor...");
            blocks = JSON.parse(serverStates.getString("last_crater_blocks"));
            idList = JSON.parse(serverStates.getString("last_crater_idList"));
            cx = serverStates.getNumber("last_crater_cx");
            cy = serverStates.getNumber("last_crater_cy");
            cz = serverStates.getNumber("last_crater_cz");
            minY = serverStates.getNumber("last_crater_minY");
            maxY = serverStates.getNumber("last_crater_maxY");
```
