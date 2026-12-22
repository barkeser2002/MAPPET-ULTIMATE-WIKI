# Örnek: Sıcak patates

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/7 · [önceki](sicak-patates-3.md) · [sonraki](sicak-patates-5.md)

## Kod (devam)

```javascript
// Oyun boyunca tek döngü çalışır; ne yapılacağına zaman damgaları karar verir
function dongu(c, jeton)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;

    var simdi = Date.now(), kalan = [];

    for (var i = 0; i < s.oyuncu.length; i++)
    {
        var o = c.getServer().getPlayer(s.oyuncu[i]);

        if (o && icerde(o)) kalan.push(s.oyuncu[i]);
        else ele(c, s, s.oyuncu[i], "§7Alandan ayrıldın");
    }

    s.oyuncu = kalan;

    if (s.tutan !== "" && kalan.indexOf(s.tutan) < 0) araVer(s, simdi);

    if (s.tutan !== "" && simdi >= s.bitis)
    {
        var patlayan = s.tutan;

        s.oyuncu.splice(s.oyuncu.indexOf(patlayan), 1);
        patlat(c, s, patlayan);
        araVer(s, simdi);
    }

    if (s.oyuncu.length <= 1) { bitir(c, s, s.oyuncu[0]); return; }

    if (s.tutan === "" && simdi >= s.bas)
    {
        s.bitis = simdi + (FITIL_EN_AZ + Math.random() * (FITIL_EN_COK - FITIL_EN_AZ)) * 1000;
        ver(c, s, s.oyuncu[Math.floor(Math.random() * s.oyuncu.length)]);
    }

    yaz(s);
    herkese(c, s, function (o) { cubuk(o, s, simdi); });
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { dongu(x, jeton); });
}

function araVer(s, simdi) { s.tutan = ""; s.bas = simdi + 3000; }
```
