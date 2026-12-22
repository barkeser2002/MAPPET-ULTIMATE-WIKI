# Örnek: Deve cüce

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](deve-cuce-2.md) · [sonraki](deve-cuce-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!yetkiliMi(p)) return;
    if (oku()) { p.send("§eOyun zaten sürüyor. Bitirmek için iptal fonksiyonunu çalıştır."); return; }

    var liste = c.getServer().getAllPlayers(), s = { oyuncu: [], izleyen: [], tur: 0, jeton: String(Math.random()) };

    for (var i = 0; i < liste.size(); i++) if (icerde(liste.get(i))) s.oyuncu.push(String(liste.get(i).getName()));

    if (s.oyuncu.length < EN_AZ) { p.send("§eAlanda en az " + EN_AZ + " oyuncu olmalı."); return; }

    s.izleyen = s.oyuncu.slice();            // elenenler de duyuruları görsün
    yaz(s);
    herkese(c, s, function (o) { baslik(o, "§a§lHAZIR OL", "§7CÜCE: eğil   DEVE: ayakta kal", 50); });

    var jeton = s.jeton;

    c.scheduleScript(60, function (x) { komutVer(x, jeton); });
}

function herkese(c, s, is)
{
    for (var i = 0; i < s.izleyen.length; i++)
    {
        var o = c.getServer().getPlayer(s.izleyen[i]);

        if (o) is(o);
    }
}

function baslik(o, ust, alt, sure)
{
    o.sendTitleDurations(0, sure, 4);
    o.sendTitle(ust);
    o.sendSubtitle(alt);
}
```
