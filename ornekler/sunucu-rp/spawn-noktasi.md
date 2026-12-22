# Örnek: Spawn noktası

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](spawn-noktasi-2.md)

Oyuncu `!spawn` yazar, üç saniye yerinde durur ve spawn noktasına gider. Bu sürede bir bloktan fazla uzaklaşırsa ışınlanma iptal olur. Noktayı yetkili, istediği yerde durup `!spawn ayarla` yazarak belirler.

## Kurulum

1. `spawn-noktasi` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `player_chat` tetikleyicisine script bloğu ekle: script `spawn-noktasi`, fonksiyon `main`.
3. Kendini yetkili yap: `/mp state set <oyuncu> rp_yetkili 1`.

Denemek için bir yerde `!spawn ayarla` yaz, uzaklaş ve `!spawn` yaz.

## Kod

İndir: [spawn-noktasi.js](../../raw/ornekler/sunucu-rp/spawn-noktasi.js)

```javascript
// spawn-noktasi.js: !spawn komutu, kıpırdamadan bekleme, yöneticinin noktayı ayarlaması
// Tetikleyici: player_chat -> main   Komutlar: !spawn, !spawn ayarla

var ANAHTAR = "rp_spawn";
var BEKLE_SN = 3;

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var m = String(c.getValue("message") || "").trim().toLowerCase();

    if (m === "!spawn") { c.cancel(); git(c, p); }
    else if (m === "!spawn ayarla") { c.cancel(); ayarla(c, p); }
}

function ayarla(c, p)
{
    if (p.getStates().getNumber("rp_yetkili") !== 1) { p.send("§cBu komut için yetkin yok."); return; }

    if (Math.abs(p.getDimension()) > 1) { p.send("§cSpawn yalnız ana dünya, Nether ya da End'de olabilir."); return; }

    var pos = p.getPosition();

    c.getServer().getStates().setString(ANAHTAR, JSON.stringify({ x: pos.x, y: pos.y, z: pos.z, boyut: p.getDimension() }));
    p.send("§aSpawn noktası ayarlandı.");
}
```
