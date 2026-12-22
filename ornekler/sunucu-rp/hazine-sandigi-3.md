# Örnek: Hazine sandığı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](hazine-sandigi-2.md) · [sonraki](hazine-sandigi-4.md)

## Kod (devam)

```javascript
// Süren av: alan yüklenince sandığı koy, süre dolunca ya da sandık kırılınca bitir
function izle(c, st, w, h, simdi)
{
    if (simdi > h.bitis)
    {
        // Alan yüklü değilse sandık orada kalır; yeri not et, yüklenince kaldır
        if (h.kondu && !kaldir(w, h)) yaz(st, ESKI, oku(st, ESKI, []).concat([{ x: h.x, y: h.y, z: h.z }]));

        bitir(c, st, "§7Hazine sandığı ortadan kayboldu.");
        return;
    }

    if (!yuklu(w, h)) return;                              // henüz kimse yaklaşmadı

    var blok = blokId(w, h.x, h.y, h.z);

    if (h.kondu)
    {
        if (blok !== SANDIK) bitir(c, st, "§7Hazine sandığı kırıldı.");
    }
    else if (blok !== HAVA) bitir(c, st, "§7Hazine sandığı ortadan kayboldu.");      // yer dolu
    else
    {
        w.setBlock(mappet.createBlockState(SANDIK, 2), h.x, h.y, h.z);
        doldur(w.getInventory(h.x, h.y, h.z));
        h.kondu = true;
        yaz(st, KAYIT, h);
    }
}

function bitir(c, st, yazi)
{
    st.reset(KAYIT);
    duyur(c, yazi);
}

function doldur(inv)
{
    var bas = Math.floor(Math.random() * inv.size());

    for (var i = 0; i < GANIMET.length; i++)
    {
        var g = GANIMET[i], adet = g[1] + Math.floor(Math.random() * (g[2] - g[1] + 1));

        // 7'şer atlayınca 27 yuvalı sandıkta aynı yuvaya ikinci eşya düşmez
        if (Math.random() < g[3]) inv.setStack((bas + i * 7) % inv.size(), mappet.createItem(g[0], adet));
    }
}
```
