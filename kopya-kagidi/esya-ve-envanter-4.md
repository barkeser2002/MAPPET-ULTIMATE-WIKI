# Kopya kâğıdı: Eşya ve envanter

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 4/4 · [önceki](esya-ve-envanter-3.md)

## Sayma, alma, verme

```javascript
function say(inv, id)
{
    var n = 0;

    for (var i = 0; i < Math.min(36, inv.size()); i++)
    {
        var e = inv.getStack(i);

        if (!e.isEmpty() && String(e.getItem().getId()) === id) n += e.getCount();
    }

    return n;
}

// Yeterince varsa alır ve true döndürür; yoksa hiçbirine dokunmaz
function al(inv, id, adet)
{
    if (say(inv, id) < adet) return false;

    for (var i = 0; i < Math.min(36, inv.size()) && adet > 0; i++)
    {
        var e = inv.getStack(i);

        if (e.isEmpty() || String(e.getItem().getId()) !== id) continue;

        var n = Math.min(adet, e.getCount());

        e.setCount(e.getCount() - n);
        inv.setStack(i, e);
        adet -= n;
    }

    return true;
}

// 64'ten çok eşyayı yığınlara bölerek verir
function ver(p, id, adet)
{
    var sinir = mappet.createItem(id).getMaxCount();

    for (; adet > 0; adet -= sinir) p.giveItem(mappet.createItem(id, Math.min(sinir, adet)));
}
```

Kullanımı: `if (al(p.getInventory(), "minecraft:emerald", 5)) ver(p, "minecraft:diamond", 1);`

- Sırası önemli: önce al, sonra ver. Tersi, hata çıkınca bedava eşya demektir.
- Bir eşyayı iki yere koyacaksan ikincisine `e.copy()` ver; aynı nesne iki yuvada birlikte değişir.
- Eşyayı tanırken ada değil kimliğe ya da kendi NBT etiketine bak; adı her oyuncu örste değiştirebilir.
