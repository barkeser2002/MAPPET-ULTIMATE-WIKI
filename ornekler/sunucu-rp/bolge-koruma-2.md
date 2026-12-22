# Örnek: Bölge koruma

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](bolge-koruma.md) · [sonraki](bolge-koruma-3.md)

## Kod (devam)

```javascript
function oku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(KAYIT)) || "{}"); }
    catch (e) { return {}; }
}

function yaz(c, b)
{
    c.getServer().getStates().setString(KAYIT, JSON.stringify(b));
}

// Noktayı içeren bölgelerden en küçüğü: şehir içindeki ev, şehrin kuralını ezer
function bolgeBul(c, boyut, x, y, z)
{
    var hepsi = oku(c), secilen = null;

    for (var ad in hepsi)
    {
        var b = hepsi[ad];

        if (b.boyut !== boyut || x < b.x1 || x > b.x2 || y < b.y1 || y > b.y2 || z < b.z1 || z > b.z2) continue;

        var hacim = (b.x2 - b.x1 + 1) * (b.y2 - b.y1 + 1) * (b.z2 - b.z1 + 1);

        if (!secilen || hacim < secilen.hacim) secilen = { ad: ad, bolge: b, hacim: hacim };
    }

    return secilen;
}

function izinli(c, p, x, y, z)
{
    if (p.getStates().getNumber("rp_yetkili") === 1) return true;

    var s = bolgeBul(c, p.getDimension(), x, y, z);

    return !s || s.bolge.uyeler.indexOf(String(p.getName()).toLowerCase()) >= 0;
}

// Blok kırma ve koyma. Olayı durdurduysa true döndürür
function kirma(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || izinli(c, p, Number(c.getValue("x")), Number(c.getValue("y")), Number(c.getValue("z")))) return false;

    c.cancel();

    if (String(c.getValue("hand")) !== "off") p.sendActionBar("§cBu bölge korumalı.");

    return true;
}

function kullanma(c)
{
    if (KILITLI.test(String(c.getValue("block"))) && kirma(c)) tazele(c);
}
```
