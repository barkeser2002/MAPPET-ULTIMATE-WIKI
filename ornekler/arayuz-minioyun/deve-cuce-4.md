# Örnek: Deve cüce

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](deve-cuce-3.md) · [sonraki](deve-cuce-5.md)

## Kod (devam)

```javascript
function komutVer(c, jeton)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;

    s.tur++;

    var secilen = Math.floor(Math.random() * (s.tur > ZOR_TUR ? KOMUT.length : 2)), k = KOMUT[secilen];
    var sure = Math.max(EN_KISA, ILK_SURE - (s.tur - 1) * 2);

    yaz(s);
    herkese(c, s, function (o)
    {
        baslik(o, k.yazi, "", sure);
        o.sendActionBar("§7Tur §f" + s.tur + "  §7Kalan oyuncu §f" + s.oyuncu.length);
        o.playStaticSound("minecraft:block.note.pling", 0.7, k.zor ? 0.8 : 1.2);
    });
    c.scheduleScript(sure - 1, function (x) { denetle(x, jeton, k.egil); });
}

function denetle(c, jeton, egil)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;

    var kalan = [], yanilan = [];

    for (var i = 0; i < s.oyuncu.length; i++)
    {
        var o = c.getServer().getPlayer(s.oyuncu[i]);

        if (!o) continue;                    // oyundan çıkan sessizce düşer

        if (!icerde(o)) ele(c, s.oyuncu[i]);         // alandan çıkan tur beklemeden elenir
        else if (o.isSneaking() === egil) kalan.push(s.oyuncu[i]);
        else yanilan.push(s.oyuncu[i]);
    }

    if (kalan.length === 0 && yanilan.length > 1)            // hepsi birden yanıldı: kimse elenmez
    {
        s.oyuncu = yanilan;
        herkese(c, s, function (o) { baslik(o, "§e§lHEPİNİZ YANILDINIZ", "§7Tur tekrarlanıyor", 25); });
    }
    else
    {
        s.oyuncu = kalan;

        for (i = 0; i < yanilan.length; i++) ele(c, yanilan[i]);

        if (kalan.length <= 1) { bitir(c, s, kalan[0]); return; }
    }

    yaz(s);
    c.scheduleScript(ARA - 1, function (x) { komutVer(x, jeton); });
}
```
