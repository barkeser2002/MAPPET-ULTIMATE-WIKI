# Örnek: İtibar sistemi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](itibar-sistemi-2.md) · [sonraki](itibar-sistemi-4.md)

## Kod (devamı)

```javascript
function degistir(p, id, fark)
{
    var f = FRAKSIYONLAR[id];
    var once = puan(p, id);
    var simdi = Math.max(0, Math.min(EN_COK, once + fark));

    p.getStates().setNumber("factions." + id, simdi);
    p.send("§8» " + f.renk + f.ad + " " + (fark > 0 ? "§a+" : "§c") + fark);

    if (kademe(once) === kademe(simdi)) return;

    p.sendTitleDurations(5, 40, 15);
    p.sendTitle(kademe(simdi).ad);
    p.sendSubtitle(f.renk + f.ad);
    p.playStaticSound(simdi > once ? "minecraft:entity.player.levelup" : "minecraft:entity.wither.ambient", 0.6, 1);
}

function kademe(puan)
{
    var sonuc = KADEMELER[0];

    for (var i = 0; i < KADEMELER.length; i++) if (puan >= KADEMELER[i].puan) sonuc = KADEMELER[i];

    return sonuc;
}

function menu(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var ui = mappet.createUI().background();              // buton yok, handler da gerekmez
    var g = ui.graphics(), y = 28;

    g.rx(0.5, -120).ry(0.5, -70).wh(240, 140);
    g.rect(0, 0, 240, 140, 0xe8141a22);
    g.text("§lİtibarın", 120, 12, 0xffffff, 0.5, 0.5);

    for (var id in FRAKSIYONLAR)
    {
        var n = puan(p, id);

        g.text(FRAKSIYONLAR[id].renk + FRAKSIYONLAR[id].ad, 12, y, 0xffffff);
        g.text(kademe(n).ad + " §8" + n, 228, y, 0xffffff, 1, 0);
        g.rect(12, y + 12, 216, 5, 0xff0a0d12);
        g.rect(12, y + 12, Math.floor(216 * n / EN_COK), 5, n < 100 ? 0xffc62828 : (n < 200 ? 0xfff9a825 : 0xff2e7d32));
        y += 34;
    }

    p.openUI(ui);
}
```

## Ayarlar

- `FRAKSIYONLAR`: ad, renk, `baslangic` puanı ve `olunce` tablosu.
- `KADEMELER`: puan sınırları ve adları.
