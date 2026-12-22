# Örnek: Dönüşüm sahnesi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](donusum-sahnesi-2.md) · [sonraki](donusum-sahnesi-4.md)

```javascript
function sahne(c, ad, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || p.getHp() <= 0)
    {
        delete FORM[ad];
        return;
    }

    if (tick >= AYAR.toplama)
    {
        patla(c, p, ad);
        return;
    }

    var w = p.getWorld(), pos = p.getPosition(), k = tick / AYAR.toplama;

    // ilk yarıda yavaşça yüksel, sonra havada asılı kal
    p.setMotion(0, k < 0.5 ? 0.07 : 0.005, 0);
    p.setFallDistance(0);

    // çevreden içeri akan noktalar: k büyüdükçe sıklaşır
    for (var i = 0; i < 3 + k * 8; i++)
    {
        var a = Math.random() * Math.PI * 2, r = 4 * (1 - (tick % 12) / 12) + 0.6;

        toz(w, { x: pos.x + Math.cos(a) * r, y: pos.y + Math.random() * 2, z: pos.z + Math.sin(a) * r }, AYAR.dis);
    }

    // yerden yükselen, sıkışan halka
    halka(w, AYAR.ic, { x: pos.x, y: pos.y + (tick % 15) / 15 * 2.2, z: pos.z }, 1.4 - k * 0.6, 14, tick * 0.2);

    if (tick % 10 === 0) ses(w, "block.note.basedrum", pos, 0.5 + k, 0.5 + k);
    if (tick === 20) p.sendActionBar("§eGüç toplanıyor...");
    if (tick === AYAR.toplama - 8) ses(w, "entity.lightning.thunder", pos, 1, 1.6);

    c.scheduleScript(0, function (ctx) { sahne(ctx, ad, tick + 1); });
}

// entity_attacked: sahne sırasında gelen vuruşu sil
function koru(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var f = FORM[String(p.getName())];

    if (f && f.asama === "sahne") c.cancel();
}

// ---- 2. aşama: patlama ve biçim değişimi ----
```
