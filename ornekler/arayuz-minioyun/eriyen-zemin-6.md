# Örnek: Eriyen zemin

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 6/8 · [önceki](eriyen-zemin-5.md) · [sonraki](eriyen-zemin-7.md)

## Kod (devam)

```javascript
function geriSay(c, kalan, jeton)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;

    herkese(c, s, function (o)
    {
        baslik(o, kalan > 0 ? "§e§l" + kalan : "§a§lKOŞ!", "§7Durma, bastığın yer eriyor", 18);
        o.playStaticSound("minecraft:block.note.pling", 0.7, kalan > 0 ? 1 : 2);
    });

    if (kalan > 0) c.scheduleScript(19, function (x) { geriSay(x, kalan - 1, jeton); });
    else dongu(c, jeton);
}

function dongu(c, jeton)
{
    var s = oku();

    if (!s || s.jeton !== jeton) return;

    var w = dunya(c), hava = mappet.createBlockState("minecraft:air", 0), uyari = mappet.createBlockState(UYARI[0], UYARI[1]);
    var ayakta = [], i;

    s.t += 2;

    // Süresi dolan bloklar. Liste zaman sırasında olduğu için baştan almak yeter.
    while (s.sil.length > 0 && s.sil[0][3] <= s.t)
    {
        var b = s.sil.shift();

        w.setBlock(hava, b[0], b[1], b[2]);
    }

    for (i = 0; i < s.oyuncu.length; i++)
    {
        var o = c.getServer().getPlayer(s.oyuncu[i]);

        if (!o) continue;                    // oyundan çıkan sessizce düşer
        if (disarida(o)) { ele(o); continue; }

        ayakta.push(s.oyuncu[i]);
        erit(w, s, o.getPosition(), uyari);
    }

    s.oyuncu = ayakta;

    if (ayakta.length <= 1) { bitir(c, s, ayakta[0]); return; }         // ikisi birden düştüyse ayakta[0] yoktur

    yaz(s);

    if (s.t % 20 === 0) herkese(c, s, function (x) { x.sendActionBar("§7Ayakta kalan §f" + s.oyuncu.length + "  §7Süre §f" + s.t / 20 + " sn"); });

    c.scheduleScript(1, function (x) { dongu(x, jeton); });          // zamanlanmış fonksiyonun içinde 1, 2 tick eder
}
```
