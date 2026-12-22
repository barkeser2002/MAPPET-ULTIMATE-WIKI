# Örnek: Blok günlüğü

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](blok-gunlugu.md) · [sonraki](blok-gunlugu-3.md)

## Kod (devam)

```javascript
function ekle(c, is)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || !IZLENEN.test(String(c.getValue("block")))) return;

    var a = anahtar(p.getDimension(), Number(c.getValue("x")), Number(c.getValue("y")), Number(c.getValue("z")));
    var l = oku(c, a), son = l[l.length - 1], ad = String(p.getName());

    // Aynı kişi bir dakika içinde tekrar açarsa yeni satır yazma
    if (son && son.kim === ad && son.is === is && Date.now() - son.an < 60000) return;

    l.push({ kim: ad, is: is, an: Date.now() });
    c.getServer().getStates().setString(a, JSON.stringify(l.slice(-BLOK_BASI)));
}

// Çift sandık ve kapı iki bloktur, kayıt tıklanan yarıda durur: aynı türden komşunun kaydını da ekle
function topla(c, p, x, y, z)
{
    var w = p.getWorld(), blok = w.getBlock(x, y, z), id = String(blok.getBlockId()), l = [], yan = [[0, 0, 0]];

    if (/(:|trapped_)chest$/.test(id)) yan.push([1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]);
    if (/_door$/.test(id)) yan.push([0, 1, 0], [0, -1, 0]);

    yan.forEach(function (k)
    {
        var x2 = x + k[0], y2 = y + k[1], z2 = z + k[2];

        if (w.getBlock(x2, y2, z2).isSameBlock(blok)) l = l.concat(oku(c, anahtar(p.getDimension(), x2, y2, z2)));
    });

    return l.sort(function (a, b) { return b.an - a.an; });
}

function dokunma(c)
{
    if (String(c.getValue("hand")) === "main") ekle(c, "açtı");
}

function kirma(c)
{
    ekle(c, "kırdı");
}

function sure(ms)
{
    var dk = Math.floor(ms / 60000);

    if (dk < 60) return dk + " dk";
    if (dk < 1440) return Math.floor(dk / 60) + " sa";

    return Math.floor(dk / 1440) + " gün";
}
```
