# Örnek: Renk zemini

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](renk-zemini-5.md) · [sonraki](renk-zemini-7.md)

## Kod (devam)

```javascript
// Boşluk süresince 2 tick'te bir bakar: düşen, yere çarpmadan çıkışa alınır
function dusenler(c, jeton, kalan)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;
    if (kalan <= 0) { say(c, jeton); return; }

    s.oyuncu = s.oyuncu.filter(function (ad)
    {
        var o = c.getServer().getPlayer(ad);

        if (o && disarida(o)) { ele(o); return false; }

        return !!o;                          // oyundan çıkan sessizce düşer
    });
    yaz(s);
    c.scheduleScript(1, function (x) { dusenler(x, jeton, kalan - 2); });    // zamanlanmış fonksiyonun içinde 1, 2 tick eder
}

// Düşen, uçan, arenadan çıkan ya da boyut değiştiren elenir
function disarida(o)
{
    var k = o.getPosition(), son = KARO * KARO_BOY + 1;

    return o.getDimension() !== BOYUT || o.isFlying() || k.y < DUSUS_Y || k.x < X - 1 || k.x > X + son || k.z < Z - 1 || k.z > Z + son;
}

function say(c, jeton)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;

    var ayakta = [];

    for (var i = 0; i < s.oyuncu.length; i++)
    {
        var o = c.getServer().getPlayer(s.oyuncu[i]);

        if (!o) continue;
        if (disarida(o)) ele(o);
        else ayakta.push(s.oyuncu[i]);
    }

    s.oyuncu = ayakta;

    if (ayakta.length <= 1) { bitir(c, s, ayakta[0]); return; }

    yeniTur(c, s);
}
```
