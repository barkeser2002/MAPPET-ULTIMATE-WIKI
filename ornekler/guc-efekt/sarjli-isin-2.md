# Örnek: Şarjlı ışın

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](sarjli-isin.md) · [sonraki](sarjli-isin-3.md)

```javascript
function sarj(c, ad, tick)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || p.getHp() <= 0)
    {
        delete SARJDA[ad];
        return;
    }

    var guc = Math.min(1, tick / AYAR.tamSarj);

    if (!p.isSneaking())
    {
        delete SARJDA[ad];

        // çok erken bırakıldıysa sayılmasın, atıldıysa bekleme atıştan başlasın
        p.getStates().setNumber("isin_bekleme", guc < 0.15 ? 0 : Date.now() + AYAR.bekleme * 1000);

        if (guc >= 0.15) ates(c, p, guc);


        return;
    }

    var w = p.getWorld(), el = ileri(goz(p), p.getLook(), 1.2);

    kure(w, el, 0.15 + guc * 0.35, 6 + Math.round(guc * 14));

    // uzaktan küreye doğru akan noktalar
    var a = Math.random() * Math.PI * 2, r = 2 * (1 - (tick % 10) / 10);

    toz(w, { x: el.x + Math.cos(a) * r, y: el.y + Math.sin(a * 3) * r * 0.5, z: el.z + Math.sin(a) * r }, DIS);

    if (tick % 8 === 0) ses(w, "block.note.harp", el, 0.6, 0.5 + guc * 1.5);

    p.sendActionBar("§bŞarj " + cubuk(guc, 20, guc >= 1 ? "§f" : "§b"));

    c.scheduleScript(1, function (ctx) { sarj(ctx, ad, tick + 2); });
}
```
