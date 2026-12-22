# Kopya kâğıdı: Sunucu tetikleyicileri

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 4/4 · [önceki](tetikleyiciler-3.md)

Sunucunun yeni sürümünde iki tane daha vardır: [komut tetikleyicisi](../yenilikler/script/player-command.md), [boyut değiştirme](../yenilikler/script/player-dimension-change.md).

## Kullanım kalıpları

İki kez gelen tıklama: `block_interact` ve `player_entity_interact` sağ ve sol el için ayrı ayrı çalışabilir.

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (String(c.getValue("hand")) === "off") return;       // yalnızca sağ el

    if (String(c.getValue("block")) !== "minecraft:lever") return;

    p.send("§7Kol: " + c.getValue("x") + " " + c.getValue("y") + " " + c.getValue("z"));
}
```

Bir script, birden çok tetikleyici: her tetikleyici bloğunda ayrı fonksiyon adı yazılabilir.

```javascript
function giris(c) { duyur(c, "§a+ "); }          // player_login
function cikis(c) { duyur(c, "§c- "); }          // player_logout

function duyur(c, isaret)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) c.send(isaret + p.getName());
}
```

- İlgisiz olayı ilk satırlarda ele; `block_break` ve `entity_damaged` çok sık çalışır.
- `c.cancel()` çağrısını koşuldan sonra yaz: [hata avı H16](../calismalar/hata-avi/yutulan-sohbet.md).
- Hasar tetikleyicisinde hasar verme: [hata avı H17](../calismalar/hata-avi/kendini-tetikleyen-hasar.md).
- Scripti elle denerken (`/mp script exec`) değerler gelmez; `c.getValue(...)` `null` olur.
