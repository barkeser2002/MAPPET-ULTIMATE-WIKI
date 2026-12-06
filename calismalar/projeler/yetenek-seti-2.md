# Proje P2: Yetenek seti

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](yetenek-seti.md) · [sonraki](yetenek-seti-3.md)

## Adım 1: tablo ve ortak kapı

```javascript
var YETENEK = {
    atil:   { ad: "Atılma",      enerji: 25, bekleme: 3000 },
    dalga:  { ad: "Şok dalgası", enerji: 40, bekleme: 8000 },
    kalkan: { ad: "Kalkan",      enerji: 30, bekleme: 20000 }
};

function oyuncu(c)
{
    var p = c.getSubject();

    return (p && p.isPlayer()) ? p : null;
}

function kalanMs(p, kod, simdi)
{
    return YETENEK[kod].bekleme - (simdi - p.getStates().getNumber("set_son_" + kod));
}

function kullan(p, kod)
{
    var y = YETENEK[kod], kalan = kalanMs(p, kod, Date.now());

    if (kalan > 0)
    {
        p.sendActionBar("§c" + y.ad + ": §e" + Math.ceil(kalan / 1000) + " sn");

        return false;
    }

    if (!enerjiHarca(p, y.enerji)) return false;

    p.getStates().setNumber("set_son_" + kod, Date.now());

    return true;
}
```

Sıra bilinçli: önce bekleme süresi, sonra enerji. Tersi olsaydı bekleme süresindeki yeteneğe basan oyuncu enerji kaybeder, karşılığında hiçbir şey almazdı. Süre damgası ise ancak ikisi de geçilince yazılır.
