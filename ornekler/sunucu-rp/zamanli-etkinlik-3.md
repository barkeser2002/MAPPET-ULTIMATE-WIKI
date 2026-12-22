# Örnek: Zamanlı etkinlik

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](zamanli-etkinlik-2.md) · [sonraki](zamanli-etkinlik-4.md)

## Kod (devam)

```javascript
function basla(c, e)
{
    var hepsi = c.getServer().getAllPlayers();

    duyur(c, "§a§l" + e.ad + " başladı! §7Bitiş: " + e.bit);

    for (var i = 0; i < hepsi.size(); i++)
    {
        hepsi.get(i).sendTitle("§6" + e.ad);
        hepsi.get(i).playStaticSound("minecraft:ui.toast.challenge_complete", 0.7, 1);
    }
}

function duyur(c, yazi)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++) hepsi.get(i).send(yazi);
}

function komut(c)
{
    var p = c.getSubject(), gunler = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"], simdi = haftaDk();

    if (!p || !p.isPlayer()) return;
    if (String(c.getValue("message") || "").trim().toLowerCase() !== "!etkinlik") return;

    c.cancel();

    ETKINLIKLER.forEach(function (e)
    {
        var gun = e.gunler.map(function (g) { return gunler[g]; }).join(", ");

        p.send("§6" + e.ad + " §7" + gun + " " + e.bas + "-" + e.bit + (konum(e, simdi).acik ? " §a(şu an açık)" : ""));
    });
}
```

## Ayarlar

- `ETKINLIKLER`: `gunler` 0 pazar ile 6 cumartesi arasındaki sayılardır. `bas` ve `bit` `"20:00"` biçiminde yazılır. `etki`, etkinlik sürerken 1 olan sunucu state'idir.
- `SAAT_FARKI`: UTC farkı. Türkiye için 3.
- `UYARI_DK`: başlamadan kaç dakika önce uyarı yazılacağı.
