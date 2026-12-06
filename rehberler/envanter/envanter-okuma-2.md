# Rehber: Envanteri okuma ve değiştirme

[← Eşya ve envanter](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](envanter-okuma.md)

```javascript
function yerVar(p, esya)
{
    var inv = p.getInventory(), id = esya.getItem().getId(), gerek = esya.getCount();

    for (var i = 0; i < 36 && gerek > 0; i++)
    {
        var s = inv.getStack(i);

        if (!s || s.isEmpty()) return true;

        if (s.getItem().getId() === id && s.getMeta() === esya.getMeta() && !s.hasData())
        {
            gerek -= s.getMaxCount() - s.getCount();
        }
    }

    return gerek <= 0;
}
```

Başka oyuncunun eşyalarını kopyalama (`deneme3.js`): alt çubuğu ve zırhı yuva yuva kopyalar.

```javascript
function kopyala(kimden, kime)
{
    var a = kimden.getInventory(), b = kime.getInventory();

    for (var i = 0; i <= 8; i++) b.setStack(i, a.getStack(i).copy());
    for (var j = 36; j <= 39; j++) b.setStack(j, a.getStack(j).copy());
}
```

`copy()` şart: aynı nesneyi iki envantere koyarsan birindeki değişiklik diğerini de etkiler.

Dikkat edilecekler:

- `getStack` boş yuvada `null` değil boş eşya döndürebilir. İkisini de sına: `!s || s.isEmpty()`.
- Adet değiştirdikten sonra `setStack` ile geri yaz; değişikliğin istemciye ulaşmasını garantiler.
- Ender sandığı ayrı bir envanterdir: `p.getEnderChest()`, 27 yuva.
- Eşya eklerken yuva aramak yerine `giveItem` kullan; yığınları kendisi birleştirir.

Kaynak scriptler: `EnventerCalByPolat.js`, [`codemanmarket.js`](../../root-scripts/codemanmarket/index.md), `esyacalma.js`, `deneme3.js`
