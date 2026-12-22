# Proje P7: Banka ve havale

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](banka.md) · [sonraki](banka-3.md)

`isle` artı ve eksi miktarı aynı yoldan geçirir ve sonucu `true` ya da `false` olarak söyler. Çağıran sonucu denetlemeden devam ederse para çoğalır; sonraki adımlarda her çağrının sonucuna bakılıyor.

## Adım 2: yatırma ve çekme

```javascript
function say(p)
{
    var inv = p.getInventory(), n = 0;

    for (var i = 0; i < 36; i++)
    {
        var y = inv.getStack(i);

        if (!y.isEmpty() && String(y.getItem().getId()) === ESYA) n += y.getCount();
    }

    return n;
}

function dus(p, adet)
{
    var inv = p.getInventory();

    for (var i = 0; i < 36 && adet > 0; i++)
    {
        var y = inv.getStack(i);

        if (y.isEmpty() || String(y.getItem().getId()) !== ESYA) continue;

        var al = Math.min(adet, y.getCount());

        y.setCount(y.getCount() - al);
        inv.setStack(i, y);
        adet -= al;
    }
}

function yatir(c, p, n)
{
    if (say(p) < n) return "§cÜstünde o kadar altın yok.";

    dus(p, n);
    isle(c, p.getUniqueId(), n, "yatırma");

    return "§a" + n + " altın yatırıldı.";
}

function cek(c, p, n)
{
    if (!isle(c, p.getUniqueId(), -n, "çekme")) return "§cHesabında o kadar yok.";

    for (var kalan = n; kalan > 0; kalan -= 64) p.giveItem(mappet.createItem(ESYA, Math.min(64, kalan)));

    return "§a" + n + " altın çekildi.";
}
```

Sıraya dikkat: yatırmada önce eşya alınır sonra hesap artar, çekmede önce hesap azalır sonra eşya verilir. Kural tek cümle: **önce al, sonra ver.** Arada bir hata olursa oyuncu eksik alır ve şikâyet eder; ters sırada fazla alır ve kimse söylemez.
