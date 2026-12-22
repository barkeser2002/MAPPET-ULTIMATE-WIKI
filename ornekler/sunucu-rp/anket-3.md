# Örnek: Anket

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](anket-2.md) · [sonraki](anket-4.md)

## Kod (devam)

```javascript
function goster(c, p, a)
{
    if (!a)
    {
        var eski = String(c.getServer().getStates().getString(SONUC));

        p.send("§7Açık anket yok." + (eski ? " Son anket:" : ""));

        if (eski) JSON.parse(eski).forEach(function (s) { p.send(s); });

        return;
    }

    p.send("§6[Anket] §f" + a.soru);

    for (var i = 0; i < a.secenek.length; i++)
    {
        var m = mappet.createCompound();

        m.setString("text", "§e " + (i + 1) + ") §f" + a.secenek[i] + (a.oy[String(p.getUniqueId())] === i ? " §a(oyun)" : ""));
        m.setNBT("clickEvent", '{action:"run_command",value:"!oy ' + (i + 1) + '"}');
        p.sendRaw(m);
    }
}

function oyVer(c, p, no)
{
    var a = oku(c);

    if (!a) { p.send("§7Açık anket yok."); return; }
    if (no < 1 || no > a.secenek.length) { p.send("§7Kullanım: §f!oy <1-" + a.secenek.length + ">"); return; }

    a.oy[String(p.getUniqueId())] = no - 1;                 // tekrar oy veren eski oyunu değiştirir
    yaz(c, a);
    p.send("§aOyun kaydedildi: §f" + a.secenek[no - 1]);
}

function sure(c)
{
    var a = oku(c);

    if (a && Date.now() > a.bitis) sonuc(c, a);
}
```
