# Proje P3: Muhafız ekibi

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](muhafiz-ekibi-2.md) · [sonraki](muhafiz-ekibi-4.md)

## Adım 2: çağırma ve dağıtma

```javascript
function cagir(c, p)
{
    if (canlilar(c, ekipOku(p).uyeler).length > 0) { p.sendActionBar("§7Ekibin zaten yanında."); return; }

    var pos = p.getPosition(), yaw = p.getYaw() * Math.PI / 180, ad = String(p.getName());
    var e = { uyeler: [], kip: "izle", hedef: "", bitis: Date.now() + OMUR_MS };

    for (var i = 0; i < KISI; i++)
    {
        var yan = (i - (KISI - 1) / 2) * 1.5;                    // -1.5, 0, 1.5
        var npc = c.getWorld().spawnNpc(SABLON, pos.x + Math.cos(yaw) * yan + Math.sin(yaw) * 2.5,
            pos.y, pos.z + Math.sin(yaw) * yan - Math.cos(yaw) * 2.5);

        if (!npc) break;

        npc.setName(ad + " muhafızı " + (i + 1));
        npc.follow(ad);
        e.uyeler.push(String(npc.getUniqueId()));
    }

    if (e.uyeler.length < KISI)                                  // ya hep ya hiç
    {
        kaldir(c, e.uyeler);
        p.send("§cEkip çağrılamadı. NPC şablonu var mı: " + SABLON);

        return;
    }

    ekipYaz(p, e);
    donguyuBaslat(c, ad, e.uyeler);
    p.sendActionBar("§aEkip geldi.");
}

function dagit(c, p)
{
    kaldir(c, ekipOku(p).uyeler);
    p.getStates().reset("ekip");
    p.sendActionBar("§7Ekip dağıtıldı.");
}
```

Diziliş: oyuncunun bakış yönü `(-sin, cos)`, arkası `(sin, -cos)`, yanı `(cos, sin)` vektörüdür (açı radyan cinsinden yaw). Her muhafız 2,5 blok arkada, yana doğru 1,5 blok arayla durur.
