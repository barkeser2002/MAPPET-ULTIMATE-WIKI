# Örnek: Parkur sayacı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](parkur-sayaci-2.md) · [sonraki](parkur-sayaci-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), eski = oku(ad), k = p.getPosition();

    // Plaka ve bölge art arda tetiklenebilir: yeni başladıysa yok say
    if (eski && eski.ara.length === 0 && Date.now() - eski.bas < 1000) return;

    var s = { bas: Date.now(), ara: [], dusus: 0, don: [k.x, k.y, k.z], boyut: p.getDimension(), jeton: String(Math.random()) };

    yaz(ad, s);                              // jeton değişti: önceki koşunun döngüsü durur
    p.sendTitleDurations(0, 15, 5);
    p.sendTitle("§a§lKOŞ!");
    p.playStaticSound("minecraft:block.note.pling", 0.8, 1.5);
    dongu(c, ad, s.jeton);
}

function yakin(k, n) { return Math.abs(k.x - n[0] - 0.5) <= YARICAP && Math.abs(k.z - n[2] - 0.5) <= YARICAP && Math.abs(k.y - n[1]) < 2; }
```
