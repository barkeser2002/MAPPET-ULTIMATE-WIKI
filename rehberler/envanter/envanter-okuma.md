# Rehber: Envanteri okuma ve değiştirme

[← Eşya ve envanter](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](envanter-okuma-2.md)

`p.getInventory()` oyuncunun envanterini verir. Yuvalar sayıyla numaralıdır:

- 0 ile 8: alt çubuk (hotbar), soldan sağa.
- 9 ile 35: ana envanter, üç sıra.
- 36 ile 39: zırh (bot, pantolon, göğüslük, kask).
- 40: sol el.

```javascript
var inv = p.getInventory();

for (var i = 0; i < inv.size(); i++)
{
    var s = inv.getStack(i);

    if (!s || s.isEmpty()) continue;

    p.send(i + ": " + s.getItem().getId() + " x" + s.getCount());
}
```

Temel işlemler: `getStack(i)` okur, `setStack(i, esya)` yazar, `removeStack(i)` yuvayı boşaltıp eşyayı döndürür, `clear()` tümünü siler. `p.getHotbarIndex()` oyuncunun seçili çubuk yuvasını verir.

Belirli bir eşyayı sayma ([`codemanmarket.js`](../../root-scripts/codemanmarket/index.md)):

```javascript
function say(p, id)
{
    var inv = p.getInventory(), t = 0;

    for (var i = 0; i < 36; i++)        // zırh ve sol el hariç
    {
        var s = inv.getStack(i);

        if (s && !s.isEmpty() && s.getItem().getId() === id) t += s.getCount();
    }

    return t;
}
```

Belirli sayıda eşya silme: yığınları sırayla gez, gerektiği kadar azalt.

```javascript
function dus(p, id, adet)
{
    var inv = p.getInventory(), kalan = adet;

    for (var i = 0; i < 36 && kalan > 0; i++)
    {
        var s = inv.getStack(i);

        if (!s || s.isEmpty() || s.getItem().getId() !== id) continue;

        var n = s.getCount();

        if (n > kalan) { s.setCount(n - kalan); inv.setStack(i, s); kalan = 0; }
        else { kalan -= n; inv.removeStack(i); }
    }

    return kalan === 0;
}
```

Silmeden önce `say` ile yeterli olduğunu sına; `dus` yarıda kalırsa eşyaların bir kısmı gitmiş olur.

Yer kontrolü: verilecek eşya sığar mı?
