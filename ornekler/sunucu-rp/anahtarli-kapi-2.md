# Örnek: Anahtarlı kapı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](anahtarli-kapi.md) · [sonraki](anahtarli-kapi-3.md)

## Kod (devam)

```javascript
// Kapının iki yarısı tek kayıt olsun: üst yarıya (meta 8 ve üstü) dokunulduysa bir blok aşağısı
function kapiAnahtari(boyut, blok, meta, x, y, z)
{
    if (/_door$/.test(blok) && (meta & 8) === 8) y--;

    return boyut + ":" + x + "," + y + "," + z;
}

function olaydan(c, p)
{
    return kapiAnahtari(p.getDimension(), String(c.getValue("block")), Number(c.getValue("meta")), Number(c.getValue("x")), Number(c.getValue("y")), Number(c.getValue("z")));
}

// Eldeki eşyada bu kilidin numarası var mı?
function anahtarUyuyor(p, no)
{
    var e = p.getMainItem();

    return !e.isEmpty() && e.hasData() && String(e.getData().getString("RpAnahtar")) === no;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !KAPI.test(String(c.getValue("block")))) return;

    var kilit = oku(c)[olaydan(c, p)];

    if (!kilit || anahtarUyuyor(p, kilit.no)) return;

    c.cancel();

    if (String(c.getValue("hand")) !== "main") return;

    tazele(c);
    p.sendActionBar("§cKilitli. Doğru anahtarı eline al.");
    p.playStaticSound("minecraft:block.chest.locked", 1, 1);
}
```
